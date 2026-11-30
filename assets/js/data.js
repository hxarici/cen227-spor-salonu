// Branş, eğitmen ve haftalık seansların ortak demo verileri.
window.GYM_DATA = {
  "courses": [
    {
      "id": "fitness",
      "name": "Fitness",
      "category": "GÜÇ",
      "level": "Tüm seviyeler",
      "description": "Temel kuvvet, kondisyon ve doğru antrenman tekniğini birlikte geliştireceğimiz bir çalışma.",
      "trainerId": "ahmet",
      "duration": 60,
      "image": "assets/images/fitness.webp"
    },
    {
      "id": "pilates",
      "name": "Pilates",
      "category": "DENGE",
      "level": "Başlangıç",
      "description": "Duruş, esneklik ve core bölgesini destekleyen kontrollü egzersizler.",
      "trainerId": "zeynep",
      "duration": 50,
      "image": "assets/images/pilates.webp"
    },
    {
      "id": "yoga",
      "name": "Yoga",
      "category": "ESNEKLİK",
      "level": "Başlangıç",
      "description": "Nefes ve hareketi birleştirerek esnekliği ve beden farkındalığını geliştirmeye odaklanır.",
      "trainerId": "ayse",
      "duration": 60,
      "image": "assets/images/yoga.webp"
    },
    {
      "id": "boks",
      "name": "Boks",
      "category": "PERFORMANS",
      "level": "Orta",
      "description": "Temel tekniklerle koordinasyon, kondisyon ve çevikliği geliştiren tempolu ders.",
      "trainerId": "mert",
      "duration": 60,
      "image": "assets/images/boks.webp"
    },
    {
      "id": "zumba",
      "name": "Zumba",
      "category": "RİTİM",
      "level": "Tüm seviyeler",
      "description": "Müzik ve dans hareketleriyle enerjik kardiyo antrenmanı.",
      "trainerId": "elif",
      "duration": 45,
      "image": "assets/images/zumba.webp"
    },
    {
      "id": "spinning",
      "name": "Spinning",
      "category": "KARDİYO",
      "level": "İleri",
      "description": "Bisiklet üzerinde interval çalışmalarla dayanıklılığı zorlayan ders.",
      "trainerId": "can",
      "duration": 45,
      "image": "assets/images/spinning.webp"
    }
  ],
  "trainers": [
    {
      "id": "ahmet",
      "name": "Ahmet Yılmaz",
      "title": "Fitness Eğitmeni",
      "experience": 7,
      "specialty": "Kuvvet & kondisyon",
      "bio": "Antrenman planlarını farklı deneyim seviyelerine uyarlamayı ve güvenli teknik öğretimini önceliklendirir.",
      "image": "assets/images/fitness.webp"
    },
    {
      "id": "zeynep",
      "name": "Zeynep Kaya",
      "title": "Pilates Eğitmeni",
      "experience": 5,
      "specialty": "Postür & esneklik",
      "bio": "Duruş, nefes ve kontrollü hareket üzerine odaklanan grup dersleri yürütür.",
      "image": "assets/images/pilates.webp"
    },
    {
      "id": "ayse",
      "name": "Ayşe Demir",
      "title": "Yoga Eğitmeni",
      "experience": 6,
      "specialty": "Yoga & nefes",
      "bio": "Nefes farkındalığı ile hareketi bir araya getiren başlangıç dostu dersler hazırlar.",
      "image": "assets/images/yoga.webp"
    },
    {
      "id": "mert",
      "name": "Mert Şahin",
      "title": "Boks Eğitmeni",
      "experience": 8,
      "specialty": "Boks tekniği",
      "bio": "Temel teknik, koordinasyon ve kondisyonu birlikte geliştiren antrenmanlar planlar.",
      "image": "assets/images/boks.webp"
    },
    {
      "id": "elif",
      "name": "Elif Arslan",
      "title": "Zumba Eğitmeni",
      "experience": 4,
      "specialty": "Dans & kardiyo",
      "bio": "Eğlenceli ve enerjik koreografilerle katılımcıların hareket etmesini teşvik eder.",
      "image": "assets/images/zumba.webp"
    },
    {
      "id": "can",
      "name": "Can Öztürk",
      "title": "Spinning Eğitmeni",
      "experience": 5,
      "specialty": "Bisiklet & dayanıklılık",
      "bio": "Ritimli interval seanslarıyla kondisyon ve tempo yönetimini çalıştırır.",
      "image": "assets/images/spinning.webp"
    }
  ],
  "days": [
    "Pazartesi",
    "Salı",
    "Çarşamba",
    "Perşembe",
    "Cuma",
    "Cumartesi",
    "Pazar"
  ],
  "schedule": [
    {
      "day": 0,
      "time": "09:00",
      "courseId": "yoga",
      "endTime": "10:00",
      "trainerId": "ayse",
      "room": "Yoga Stüdyosu"
    },
    {
      "day": 0,
      "time": "18:00",
      "courseId": "fitness",
      "endTime": "19:00",
      "trainerId": "ahmet",
      "room": "Kuvvet Salonu"
    },
    {
      "day": 1,
      "time": "10:00",
      "courseId": "pilates",
      "endTime": "10:50",
      "trainerId": "zeynep",
      "room": "Pilates Stüdyosu"
    },
    {
      "day": 1,
      "time": "19:00",
      "courseId": "boks",
      "endTime": "20:00",
      "trainerId": "mert",
      "room": "Boks Salonu"
    },
    {
      "day": 2,
      "time": "09:30",
      "courseId": "spinning",
      "endTime": "10:15",
      "trainerId": "can",
      "room": "Bisiklet Stüdyosu"
    },
    {
      "day": 2,
      "time": "18:30",
      "courseId": "zumba",
      "endTime": "19:15",
      "trainerId": "elif",
      "room": "Dans Stüdyosu"
    },
    {
      "day": 3,
      "time": "10:00",
      "courseId": "yoga",
      "endTime": "11:00",
      "trainerId": "ayse",
      "room": "Yoga Stüdyosu"
    },
    {
      "day": 3,
      "time": "19:00",
      "courseId": "fitness",
      "endTime": "20:00",
      "trainerId": "ahmet",
      "room": "Kuvvet Salonu"
    },
    {
      "day": 4,
      "time": "11:00",
      "courseId": "pilates",
      "endTime": "11:50",
      "trainerId": "zeynep",
      "room": "Pilates Stüdyosu"
    },
    {
      "day": 4,
      "time": "18:30",
      "courseId": "boks",
      "endTime": "19:30",
      "trainerId": "mert",
      "room": "Boks Salonu"
    },
    {
      "day": 5,
      "time": "10:00",
      "courseId": "zumba",
      "endTime": "10:45",
      "trainerId": "elif",
      "room": "Dans Stüdyosu"
    },
    {
      "day": 5,
      "time": "12:00",
      "courseId": "spinning",
      "endTime": "12:45",
      "trainerId": "can",
      "room": "Bisiklet Stüdyosu"
    },
    {
      "day": 6,
      "time": "11:00",
      "courseId": "yoga",
      "endTime": "12:00",
      "trainerId": "ayse",
      "room": "Yoga Stüdyosu"
    },
    {
      "day": 6,
      "time": "13:00",
      "courseId": "fitness",
      "endTime": "14:00",
      "trainerId": "ahmet",
      "room": "Kuvvet Salonu"
    }
  ]
};
