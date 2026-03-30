import { Question } from "../types/quiz";

export const mockQuestions: Question[] = [
  {
    id: 1,
    questionText:
      "Bir deprem sonrası 12 ambulansın olay yerine ulaşma süreleri (dakika) aşağıdaki gibi kaydedilmiştir: 8, 9, 10, 12, 14, 15, 16, 18, 20, 25, 30, 50. Veri setinde özellikle 50 dakikalık sürenin diğer değerlerden belirgin biçimde uzak olduğu görülmektedir. Bu bilgilere göre aşağıdaki yorumlardan hangisi en doğrudur?",
    options: [
      "Ortalama bu veri setinden hemen hiç etkilenmez.",
      "Medyan, aykırı değerden ortalamaya göre daha az etkilenir.",
      "Standart sapma bu veri setinde kesinlikle sıfırdır.",
      "Veriler tamamen homojen yapıdadır.",
      "Değişim aralığı çok küçüktür.",
    ],
    correctAnswer: "Medyan, aykırı değerden ortalamaya göre daha az etkilenir.",
  },
  {
    id: 2,
    questionText:
      "Bir yangın ihbar merkezinde 8 olay için ilk müdahale süreleri sırasıyla 12, 13, 14, 15, 16, 17, 18 ve 19 dakika olarak kaydedilmiştir. Bu veri grubuna bakılarak aşağıdaki yorumlardan hangisi yapılmalıdır?",
    options: [
      "Veri setinde belirgin bir aykırı değer vardır.",
      "Değerler birbirine yakın olduğu için dağılım görece dardır.",
      "Ortalama bu veri setinde kullanılamaz.",
      "Medyan hesaplanamaz.",
      "Standart sapma çok yüksektir.",
    ],
    correctAnswer:
      "Değerler birbirine yakın olduğu için dağılım görece dardır.",
  },
  {
    id: 3,
    questionText:
      "Bir kurtarma ekibinin 5 farklı vakaya ulaşma süreleri 10, 15, 20, 25 ve 30 dakika olarak belirlenmiştir. Buna göre bu veri grubunun aritmetik ortalaması kaç dakikadır?",
    options: ["15", "18", "20", "22", "25"],
    correctAnswer: "20",
  },
  {
    id: 4,
    questionText:
      "Aynı veri grubunda (10, 15, 20, 25, 30) ortadaki değeri temsil eden medyan kaçtır?",
    options: ["10", "15", "20", "25", "30"],
    correctAnswer: "20",
  },
  {
    id: 5,
    questionText:
      "Bir afet koordinasyon merkezinde günlük yeni vaka sayıları şu şekilde kaydedilmiştir: 5, 6, 6, 7, 8, 8, 8, 10. Bu veri grubuna göre mod ve buna ilişkin doğru yorum hangisidir?",
    options: [
      "Mod 6'dır; çünkü en küçük tekrar eden değerdir.",
      "Mod 7'dir; çünkü veri grubunun ortasında yer alır.",
      "Mod 8'dir; çünkü en sık tekrar eden değerdir.",
      "Mod 10'dur; çünkü en büyük değerdir.",
      "Bu veri grubunda mod yoktur.",
    ],
    correctAnswer: "Mod 8'dir; çünkü en sık tekrar eden değerdir.",
  },
  {
    id: 6,
    questionText:
      "Bir sel bölgesinde 5 gün boyunca günlük tahliye edilen kişi sayıları sırasıyla 40, 45, 50, 55 ve 60 olarak kaydedilmiştir. Bu veri grubunun değişim aralığı kaçtır?",
    options: ["10", "15", "20", "25", "30"],
    correctAnswer: "20",
  },
  {
    id: 7,
    questionText:
      "Bir araştırmada “yaralıya ulaşma süresi (dakika)” değişkeni incelenmektedir. Bu değişken için aşağıdakilerden hangisi doğrudur?",
    options: [
      "Nitel veridir.",
      "Nicel veridir.",
      "Nominal veridir.",
      "Sıralı veridir.",
      "Sadece grafikle ifade edilebilir.",
    ],
    correctAnswer: "Nicel veridir.",
  },
  {
    id: 8,
    questionText:
      "Bir afet raporunda olay türleri “deprem, yangın, sel, heyelan” biçiminde sınıflandırılmıştır. Bu değişken hangi veri türüne örnektir?",
    options: ["Nicel", "Sürekli", "Nominal", "Oranlı", "Kesikli"],
    correctAnswer: "Nominal",
  },
  {
    id: 9,
    questionText:
      "Bir triyaj alanında 6 yaralının bekleme süreleri 4, 6, 8, 10, 12 ve 14 dakika olarak belirlenmiştir. Bu veri grubunun aritmetik ortalaması kaçtır?",
    options: ["7", "8", "9", "10", "11"],
    correctAnswer: "9",
  },
  {
    id: 10,
    questionText: "Aynı veri grubunda (4, 6, 8, 10, 12, 14) medyan kaçtır?",
    options: ["7", "8", "9", "10", "11"],
    correctAnswer: "9",
  },
  {
    id: 11,
    questionText:
      "Bir veri setinde bütün gözlemler birbirine eşitse aşağıdakilerden hangisi doğrudur?",
    options: [
      "Standart sapma en yüksek değerine ulaşır.",
      "Standart sapma sıfır olur.",
      "Medyan hesaplanamaz.",
      "Ortalama ile mod farklı olmak zorundadır.",
      "Değişim aralığı artar.",
    ],
    correctAnswer: "Standart sapma sıfır olur.",
  },
  {
    id: 12,
    questionText:
      "Bir afet eğitiminde 4 personelin sınav puanları 70, 70, 70 ve 70 olarak bulunmuştur. Bu veri grubunun standart sapması için en doğru ifade hangisidir?",
    options: ["0'dır.", "1'dir.", "2'dir.", "5'tir.", "Hesaplanamaz."],
    correctAnswer: "0'dır.",
  },
  {
    id: 13,
    questionText: "Frekans kavramı aşağıdakilerden hangisini ifade eder?",
    options: [
      "Bir değerin veri grubunda kaç kez tekrar ettiğini",
      "Veri grubunun ortalamasını",
      "En büyük ve en küçük değer arasındaki farkı",
      "Veri grubunun ortanca değerini",
      "Standart sapmayı",
    ],
    correctAnswer: "Bir değerin veri grubunda kaç kez tekrar ettiğini",
  },
  {
    id: 14,
    questionText:
      "Bir sınıfta öğrencilerin “afete hazırlık bilgi düzeyi” düşük-orta-yüksek olarak sınıflandırılmıştır. Bu değişken için en uygun ölçme düzeyi hangisidir?",
    options: ["Nominal", "Sıralı", "Oranlı", "Sürekli", "Kesikli"],
    correctAnswer: "Sıralı",
  },
  {
    id: 15,
    questionText:
      "Bir araştırmacı, afet türlerine göre olayların yüzde dağılımını tek bir grafikte göstermek istemektedir. Bu amaç için en uygun grafik türü hangisidir?",
    options: [
      "Histogram",
      "Pasta grafiği",
      "Çizgi grafiği",
      "Serpilme diyagramı",
      "Kutu grafiği",
    ],
    correctAnswer: "Pasta grafiği",
  },
  {
    id: 16,
    questionText:
      "Bir ilde bir ay boyunca kaydedilen günlük hava sıcaklıkları gibi sürekli verilerin sınıf aralıklarına göre dağılımını göstermek için en uygun grafik türü aşağıdakilerden hangisidir?",
    options: [
      "Pasta grafiği",
      "Histogram",
      "Sütun grafiği",
      "Akış şeması",
      "Ağaç diyagramı",
    ],
    correctAnswer: "Histogram",
  },
  {
    id: 17,
    questionText:
      "Bir kurumda farklı afet türlerine ait vaka sayıları ayrı kategoriler halinde karşılaştırılacaktır. Bu amaç için en uygun grafik türü aşağıdakilerden hangisidir?",
    options: [
      "Histogram",
      "Sütun grafiği",
      "Kutu grafiği",
      "Nokta diyagramı",
      "Serpilme diyagramı",
    ],
    correctAnswer: "Sütun grafiği",
  },
  {
    id: 18,
    questionText:
      "Bir veri grubunda en büyük değer ile en küçük değer arasındaki fark aşağıdakilerden hangisini verir?",
    options: [
      "Mod",
      "Medyan",
      "Değişim aralığı",
      "Aritmetik ortalama",
      "Varyans",
    ],
    correctAnswer: "Değişim aralığı",
  },
  {
    id: 19,
    questionText:
      "Bir afet sonrası sahada 7 ekibin olay yerine ulaşma süreleri küçükten büyüğe 11, 12, 13, 14, 15, 16 ve 17 dakika olarak sıralanmıştır. Bu veri grubunun medyanı kaçtır?",
    options: ["12", "13", "14", "15", "16"],
    correctAnswer: "14",
  },
  {
    id: 20,
    questionText:
      "Bir lojistik çalışmada 8 araç için malzeme teslim süreleri 20, 21, 22, 23, 24, 25, 26 ve 60 dakika olarak ölçülmüştür. Bu veri grubunda aşağıdaki yorumlardan hangisi en uygundur?",
    options: [
      "Aykırı değer bulunmadığı için ortalama en güvenilir ölçüdür.",
      "60 dakikalık değer nedeniyle ortalama yukarı doğru etkilenebilir.",
      "Medyan, bu veri grubunda kullanılamaz.",
      "Tüm değerler homojen yapıdadır.",
      "Standart sapma sıfıra çok yakındır.",
    ],
    correctAnswer:
      "60 dakikalık değer nedeniyle ortalama yukarı doğru etkilenebilir.",
  },
  {
    id: 21,
    questionText:
      "Bir afet eğitimi sonunda 5 personelin test puanları 60, 70, 75, 80 ve 90 olarak belirlenmiştir. Bu veri grubunun aritmetik ortalaması kaçtır?",
    options: ["70", "72", "75", "78", "80"],
    correctAnswer: "75",
  },
  {
    id: 22,
    questionText: "Aynı veri grubunda (60, 70, 75, 80, 90) medyan kaçtır?",
    options: ["70", "72", "75", "80", "90"],
    correctAnswer: "75",
  },
  {
    id: 23,
    questionText:
      "Bir veri setinde değerler ortalamaya ne kadar uzaklaşıyorsa aşağıdakilerden hangisinin büyümesi beklenir?",
    options: ["Standart sapma", "Frekans", "Medyan", "Mod", "Gözlem sayısı"],
    correctAnswer: "Standart sapma",
  },
  {
    id: 24,
    questionText:
      "Bir veri grubunda aykırı değerler bulunduğunda merkezi eğilimi temsil etmek için çoğu zaman aşağıdakilerden hangisi ortalamaya göre daha güvenilir kabul edilir?",
    options: ["Frekans", "Medyan", "Varyans", "Histogram", "Değişim aralığı"],
    correctAnswer: "Medyan",
  },
  {
    id: 25,
    questionText:
      "Bir afet hastanesinde 9 hastanın bekleme süreleri 6, 7, 7, 8, 8, 8, 9, 10 ve 12 dakika olarak kaydedilmiştir. Bu veri grubunun modu kaçtır?",
    options: ["7", "8", "9", "10", "12"],
    correctAnswer: "8",
  },
  {
    id: 26,
    questionText:
      "Bir veri setinde ölçülen değerler birbirine çok yakın ise aşağıdaki yorumlardan hangisi yapılmalıdır?",
    options: [
      "Standart sapma genellikle düşüktür.",
      "Değişim aralığı zorunlu olarak sıfırdır.",
      "Ortalama hesaplanamaz.",
      "Medyan anlamsız hale gelir.",
      "Veri mutlaka nitel veridir.",
    ],
    correctAnswer: "Standart sapma genellikle düşüktür.",
  },
  {
    id: 27,
    questionText:
      "Aşağıdakilerden hangisi kesikli veriye örnek olarak verilebilir?",
    options: [
      "Ambulans varış süresi",
      "Vücut sıcaklığı",
      "Günlük vaka sayısı",
      "Rüzgâr hızı",
      "Kan basıncı",
    ],
    correctAnswer: "Günlük vaka sayısı",
  },
  {
    id: 28,
    questionText: "Aşağıdakilerden hangisi sürekli veriye örnektir?",
    options: [
      "Olay sayısı",
      "Ekip sayısı",
      "Yaralı sayısı",
      "Müdahale süresi",
      "Sınıf mevcudu",
    ],
    correctAnswer: "Müdahale süresi",
  },
  {
    id: 29,
    questionText:
      "Bir veri grubunda gözlem sayısını göstermek için istatistikte sıklıkla kullanılan sembol hangisidir?",
    options: ["x̄", "n", "s", "p", "r"],
    correctAnswer: "n",
  },
  {
    id: 30,
    questionText:
      "Aritmetik ortalama için yaygın olarak kullanılan gösterim aşağıdakilerden hangisidir?",
    options: ["x̄", "n", "f", "p", "r"],
    correctAnswer: "x̄",
  },
  {
    id: 31,
    questionText:
      "Bir saha çalışmasında 10 hanenin su ihtiyacı düzeyleri “yetersiz, kısmen yeterli, yeterli” biçiminde kaydedilmiştir. Bu değişken hangi veri türüne örnektir?",
    options: ["Nominal", "Sıralı", "Sürekli", "Oranlı", "Kesikli"],
    correctAnswer: "Sıralı",
  },
  {
    id: 32,
    questionText:
      "Bir veri setinde bütün değerler arttıkça yayılım da belirgin biçimde büyüyor ve gözlemler birbirinden uzaklaşıyorsa aşağıdakilerden hangisi beklenir?",
    options: [
      "Standart sapmanın küçülmesi",
      "Standart sapmanın büyümesi",
      "Medyanın yok olması",
      "Frekansın sıfırlanması",
      "Ortalama hesabının imkânsız hale gelmesi",
    ],
    correctAnswer: "Standart sapmanın büyümesi",
  },
  {
    id: 33,
    questionText:
      "Bir afet sonrası 6 gün boyunca dağıtılan yardım kolisi sayıları 100, 120, 110, 130, 140 ve 150 olarak kaydedilmiştir. Bu veri grubunun aritmetik ortalaması kaçtır?",
    options: ["120", "125", "130", "135", "140"],
    correctAnswer: "125",
  },
  {
    id: 34,
    questionText:
      "Bir veri grubunun düzenlenerek sınıflandırılması ve tekrar sayılarına göre tablo hâline getirilmesi işlemi aşağıdakilerden hangisinin hazırlanmasına yöneliktir?",
    options: [
      "Frekans tablosu",
      "Dağılım grafiği",
      "Çizgi grafiği",
      "Varyans formülü",
      "Korelasyon katsayısı",
    ],
    correctAnswer: "Frekans tablosu",
  },
  {
    id: 35,
    questionText:
      "Bir afet eğitim merkezinde 8 öğrencinin puanları 50, 55, 60, 65, 70, 75, 80 ve 85’tir. Bu veri grubunda medyan kaçtır?",
    options: ["62,5", "65", "67,5", "70", "72,5"],
    correctAnswer: "67,5",
  },
  {
    id: 36,
    questionText:
      "Bir bölgede meydana gelen afet türlerinin sayısal dağılımı “deprem 12, yangın 8, sel 5, heyelan 3” olarak verilmiştir. Kategoriler arası karşılaştırma için aşağıdaki görselleştirmelerden hangisi daha uygundur?",
    options: [
      "Histogram",
      "Sütun grafiği",
      "Kutu grafiği",
      "Serpilme diyagramı",
      "Çizgi grafiği",
    ],
    correctAnswer: "Sütun grafiği",
  },
  {
    id: 37,
    questionText:
      "Bir veri setindeki değerlerden biri aşırı derecede yüksekse ve araştırmacı merkezi eğilimi daha dengeli biçimde göstermek istiyorsa öncelikle hangi ölçüye bakmalıdır?",
    options: ["Medyan", "Frekans", "Varyans", "Değişim aralığı", "Histogram"],
    correctAnswer: "Medyan",
  },
  {
    id: 38,
    questionText:
      "Bir afet biriminde günlük çağrı sayıları 18, 19, 20, 20, 20, 21 ve 22 olarak kaydedilmiştir. Bu veri grubunun modu kaçtır?",
    options: ["18", "19", "20", "21", "22"],
    correctAnswer: "20",
  },
  {
    id: 39,
    questionText:
      "Bir veri grubunda hem aritmetik ortalama hem medyan hesaplanabiliyor; ancak değerler çok dengesiz ve geniş bir aralığa yayılıyorsa aşağıdaki ifadelerden hangisi daha uygundur?",
    options: [
      "Standart sapma küçüktür.",
      "Yayılımın fazla olduğu düşünülebilir.",
      "Tüm değerler eşittir.",
      "Mod mutlaka yoktur.",
      "Frekans tablosu hazırlanamaz.",
    ],
    correctAnswer: "Yayılımın fazla olduğu düşünülebilir.",
  },
  {
    id: 40,
    questionText:
      "Bir veri toplama sürecinde anket, gözlem ve ölçüm aşağıdakilerden hangisinin örnekleridir?",
    options: [
      "Grafik türlerinin",
      "Veri toplama yöntemlerinin",
      "Merkezi eğilim ölçülerinin",
      "Dağılım ölçülerinin",
      "Sınıflama düzeylerinin",
    ],
    correctAnswer: "Veri toplama yöntemlerinin",
  },
  {
    id: 41,
    questionText:
      "Bir hava ambulansı ekibinin 5 vakadaki uçuş süreleri 30, 35, 40, 45 ve 50 dakikadır. Bu veri grubunun ortalaması kaçtır?",
    options: ["35", "38", "40", "42", "45"],
    correctAnswer: "40",
  },
  {
    id: 42,
    questionText:
      "Bir veri grubunda ortalama, medyan ve mod birbirine çok yakın değerler veriyorsa aşağıdakilerden hangisi söylenebilir?",
    options: [
      "Veri setinde mutlaka aykırı değer vardır.",
      "Veri dağılımı genellikle daha dengeli olabilir.",
      "Standart sapma kesinlikle sıfırdır.",
      "Değişim aralığı hesaplanamaz.",
      "Veri sadece nitel olabilir.",
    ],
    correctAnswer: "Veri dağılımı genellikle daha dengeli olabilir.",
  },
  {
    id: 43,
    questionText:
      "Bir acil servis kayıt sisteminde “başvuru şekli” ambulansla geliş, kendi imkânıyla geliş ve sevkli geliş olarak kodlanmıştır. Bu değişkenin türü aşağıdakilerden hangisidir?",
    options: ["Nicel", "Kesikli", "Sürekli", "Nominal", "Oranlı"],
    correctAnswer: "Nominal",
  },
  {
    id: 44,
    questionText:
      "Bir veri setinin genel özeti hazırlanırken ortalama, medyan ve mod aşağıdaki başlıklardan hangisi altında değerlendirilir?",
    options: [
      "Merkezi eğilim ölçüleri",
      "Dağılım ölçüleri",
      "Grafik gösterimleri",
      "Veri toplama teknikleri",
      "Frekans türleri",
    ],
    correctAnswer: "Merkezi eğilim ölçüleri",
  },
  {
    id: 45,
    questionText:
      "Bir araştırmacı, standart sapması yüksek olan bir veri seti için aşağıdaki sonuçlardan hangisine ulaşmalıdır?",
    options: [
      "Gözlemler birbirine çok yakındır.",
      "Veri grubunda yayılım azdır.",
      "Veri grubundaki değerler ortalama etrafında daha geniş saçılmıştır.",
      "Tüm gözlemler aynıdır.",
      "Medyan hesaplanamaz.",
    ],
    correctAnswer:
      "Veri grubundaki değerler ortalama etrafında daha geniş saçılmıştır.",
  },
];
