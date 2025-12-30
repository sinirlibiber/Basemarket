# GitHub'a Yükleme Rehberi

Bu dosya, Predict Base projenizi GitHub'a yüklemek için adım adım talimatlar içerir.

## Adım 1: Git Repository'sini Başlatın

Terminal'de proje klasöründe şu komutları çalıştırın:

```bash
git init
```

## Adım 2: Tüm Dosyaları Stage'e Ekleyin

```bash
git add .
```

## Adım 3: İlk Commit'i Yapın

```bash
git commit -m "Initial commit: Predict Base dApp"
```

## Adım 4: GitHub'da Yeni Repository Oluşturun

1. [GitHub.com](https://github.com) adresine gidin
2. Sağ üst köşedeki **"+"** butonuna tıklayın
3. **"New repository"** seçeneğini seçin
4. Repository adını girin (örn: `predict-base`)
5. **Public** veya **Private** seçin
6. **"Initialize this repository with a README"** seçeneğini **İŞARETLEMEYİN**
7. **"Create repository"** butonuna tıklayın

## Adım 5: Remote Repository'yi Ekleyin

GitHub'da oluşturduğunuz repository'nin URL'sini kopyalayın (örn: `https://github.com/kullaniciadi/predict-base.git`)

Sonra terminal'de şu komutu çalıştırın (URL'yi kendi repository URL'inizle değiştirin):

```bash
git remote add origin https://github.com/KULLANICIADI/REPO-ADI.git
```

## Adım 6: Ana Branch'i Ayarlayın

```bash
git branch -M main
```

## Adım 7: Dosyaları GitHub'a Yükleyin

```bash
git push -u origin main
```

## Önemli Notlar

⚠️ **GÜVENLİK UYARISI:**
- `.env.local` dosyası `.gitignore`'da olduğu için yüklenmeyecek (bu iyi!)
- Asla private key'lerinizi veya hassas bilgileri commit etmeyin
- Eğer yanlışlıkla commit ettiyseniz, GitHub'da repository'yi private yapın ve geçmişi temizleyin

## Alternatif: GitHub CLI Kullanarak

Eğer GitHub CLI kuruluysa, daha hızlı bir yöntem:

```bash
gh repo create predict-base --public --source=. --remote=origin --push
```

## Sonraki Adımlar

1. GitHub'da repository'nizi açın
2. README.md dosyası otomatik görünecek
3. İsterseniz repository ayarlarından:
   - Description ekleyin: "Decentralized prediction markets on Base"
   - Topics ekleyin: `base`, `blockchain`, `prediction-markets`, `nextjs`, `solidity`
   - Website URL ekleyin (eğer deploy ettiyseniz)

## Sorun Giderme

### "remote origin already exists" hatası
```bash
git remote remove origin
git remote add origin https://github.com/KULLANICIADI/REPO-ADI.git
```

### "failed to push" hatası
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

### Private key yanlışlıkla commit edildi
1. Repository'yi hemen private yapın
2. GitHub'da Settings > Secrets'a gidin
3. Geçmişi temizlemek için:
```bash
git filter-branch --force --index-filter "git rm --cached --ignore-unmatch .env.local" --prune-empty --tag-name-filter cat -- --all
git push origin --force --all
```

