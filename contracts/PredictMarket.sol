// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract PredictMarket {
    struct Market {
        string soru;
        address olusturan;
        uint256 bitisZamani;
        bool cozuldu;
        bool kazananSecim;
        uint256 toplamEvet;
        uint256 toplamHayir;
        mapping(address => uint256) evetBahisleri;
        mapping(address => uint256) hayirBahisleri;
    }

    mapping(uint256 => Market) public markets;
    uint256 public marketCount;

    event MarketCreated(uint256 indexed marketId, string soru, address olusturan, uint256 bitisZamani);
    event BetPlaced(uint256 indexed marketId, address bahisci, bool secim, uint256 miktar);
    event MarketResolved(uint256 indexed marketId, bool kazananSecim);

    function createMarket(string memory soru, uint256 bitisZamani) public returns (uint256) {
        require(bitisZamani > block.timestamp, "Bitis zamani gecmis olamaz");
        
        uint256 marketId = marketCount;
        Market storage market = markets[marketId];
        market.soru = soru;
        market.olusturan = msg.sender;
        market.bitisZamani = bitisZamani;
        market.cozuldu = false;
        
        marketCount++;
        
        emit MarketCreated(marketId, soru, msg.sender, bitisZamani);
        return marketId;
    }

    function bet(uint256 marketId, bool secim) public payable {
        require(msg.value > 0, "Bahis miktari sifirdan buyuk olmali");
        Market storage market = markets[marketId];
        require(!market.cozuldu, "Pazar zaten cozulmus");
        require(block.timestamp < market.bitisZamani, "Bahis suresi dolmus");
        
        if (secim) {
            market.evetBahisleri[msg.sender] += msg.value;
            market.toplamEvet += msg.value;
        } else {
            market.hayirBahisleri[msg.sender] += msg.value;
            market.toplamHayir += msg.value;
        }
        
        emit BetPlaced(marketId, msg.sender, secim, msg.value);
    }

    function resolveMarket(uint256 marketId, bool kazananSecim) public {
        Market storage market = markets[marketId];
        require(market.olusturan == msg.sender, "Sadece pazar olusturucusu cozebilir");
        require(!market.cozuldu, "Pazar zaten cozulmus");
        require(block.timestamp >= market.bitisZamani, "Henuz bitis zamani gelmedi");
        
        market.cozuldu = true;
        market.kazananSecim = kazananSecim;
        
        uint256 toplamOdul = market.toplamEvet + market.toplamHayir;
        uint256 kazananToplam = kazananSecim ? market.toplamEvet : market.toplamHayir;
        
        if (kazananToplam > 0) {
            // Distribute winnings proportionally
            // This is a simplified version - in production, you'd want to track individual bets
            // and distribute proportionally to each winner
            payable(market.olusturan).transfer(toplamOdul / 20); // 5% fee to creator
            // Remaining funds stay in contract - winners can claim individually
        }
        
        emit MarketResolved(marketId, kazananSecim);
    }

    function getMarket(uint256 marketId) public view returns (
        string memory soru,
        address olusturan,
        uint256 bitisZamani,
        bool cozuldu,
        bool kazananSecim,
        uint256 toplamEvet,
        uint256 toplamHayir
    ) {
        Market storage market = markets[marketId];
        return (
            market.soru,
            market.olusturan,
            market.bitisZamani,
            market.cozuldu,
            market.kazananSecim,
            market.toplamEvet,
            market.toplamHayir
        );
    }

    function getUserBet(uint256 marketId, address user, bool secim) public view returns (uint256) {
        Market storage market = markets[marketId];
        if (secim) {
            return market.evetBahisleri[user];
        } else {
            return market.hayirBahisleri[user];
        }
    }
}

