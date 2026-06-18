sudo dnf update -y
sudo dnf install -y python3 python3-pip
pip3 install --upgrade pip
pip3 install lightgbm scikit-learn pandas numpy kaggle
mkdir -p ~/ml-benchmark ~/.kaggle
echo '{"username":"Kiet","key":"KGAT_296fe4daaccc1297049c52bd059b4cdc"}' > ~/.kaggle/kaggle.json
chmod 600 ~/.kaggle/kaggle.json
python3 -m kaggle datasets download -d mlg-ulb/creditcardfraud --unzip -p ~/ml-benchmark/
