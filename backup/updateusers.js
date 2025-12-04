const fs = require('fs');
const path = require('path');

// users.json dosyasının tam yolunu belirleyin
const filePath = path.join(__dirname, 'users.json');

const updateUsers = () => {
  // Dosyayı oku
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error(`Error reading file: ${err}`);
      return;
    }

    try {
      // JSON verisini ayrıştır
      const usersData = JSON.parse(data);

      // Toplam kullanıcı sayısını hesapla
      const totalUsers = usersData.length;

      // Yeni bir yapı oluştur
      const updatedData = {
        totalUsers: totalUsers,
        users: usersData
      };

      // Güncellenmiş veriyi JSON stringine dönüştür
      const updatedDataString = JSON.stringify(updatedData, null, 2);

      // Dosyayı güncelle
      fs.writeFile(filePath, updatedDataString, 'utf8', (err) => {
        if (err) {
          console.error(`Error writing file: ${err}`);
          return;
        }
        console.log(`Total users updated to ${totalUsers}`);
      });
    } catch (err) {
      console.error(`Error parsing JSON: ${err}`);
    }
  });
};

// Fonksiyonu çalıştır
updateUsers();
