// --- DEV SORU HAVUZU (Sistemi asla kilitlemeyecek kadar geniş) ---
const questionBank = [
    // ==========================================
    // KOLAY SEVİYE (EASY) - TOPLAM 60 SORU
    // ==========================================
    // --- Tanım (Çoktan Seçmeli - 20 Soru) ---
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Java'da bir sınıfın özelliklerini barındıran temel şablonlara ne denir?", options: ["Class", "Object", "Method", "Array"], answers: ["class", "sınıf"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "'Sogü' gibi metin verilerini saklamak için kullanılan veri tipi nedir?", options: ["String", "Integer", "Boolean", "Float"], answers: ["string"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Sınıflardan üretilen somut varlıklara ne ad verilir?", options: ["Nesne", "Sınıf", "Döngü", "Paket"], answers: ["nesne", "object"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Sınıf içinde geçerli nesneyi işaret etmek için hangi kelime kullanılır?", options: ["this", "super", "static", "final"], answers: ["this"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Derleyici tarafından yok sayılan açıklayıcı metinlere ne denir?", options: ["Yorum", "Değişken", "Metot", "Döngü"], answers: ["yorum", "comment"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Özel değişkenlere değer atamaya yarayan metotlara ne denir?", options: ["setter", "constructor", "modifier", "void"], answers: ["setter"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Java kodlarını makine diline çeviren sanal makinenin kısaltması nedir?", options: ["JVM", "JDK", "JRE", "IDE"], answers: ["jvm"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Tam sayıları tutmak için en sık kullanılan 32-bit veri tipi nedir?", options: ["int", "double", "char", "boolean"], answers: ["int"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Koşul doğru olduğu sürece çalışan temel döngü çeşidi hangisidir?", options: ["while", "if", "switch", "break"], answers: ["while"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Bir kod bloğunu başlatıp bitirmek için hangi semboller kullanılır?", options: ["{ }", "[ ]", "( )", "< >"], answers: ["süslü parantez", "{ }", "{}"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Sadece true veya false değeri alabilen veri tipi nedir?", options: ["boolean", "int", "char", "String"], answers: ["boolean"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Belirli bir sayıda tekrar eden işlemler için en uygun döngü hangisidir?", options: ["for", "while", "do-while", "if"], answers: ["for"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Geriye hiçbir değer döndürmeyen metotların dönüş tipi nedir?", options: ["void", "null", "empty", "int"], answers: ["void"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Her yerden erişilebilen en geniş erişim belirleyici hangisidir?", options: ["public", "private", "protected", "default"], answers: ["public"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Sadece kendi sınıfı içinden erişilebilen erişim belirleyici hangisidir?", options: ["private", "public", "protected", "static"], answers: ["private"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Ondalıklı sayıları tutmak için kullanılan 64-bit veri tipi nedir?", options: ["double", "int", "float", "long"], answers: ["double"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Tek bir harf veya sembol tutmak için kullanılan veri tipi nedir?", options: ["char", "String", "byte", "short"], answers: ["char"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Döngüyü tamamen kırmak ve dışarı çıkmak için ne kullanılır?", options: ["break", "continue", "return", "stop"], answers: ["break"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Döngüde o adımı atlayıp başa dönmek için ne kullanılır?", options: ["continue", "break", "pass", "skip"], answers: ["continue"] },
    { type: "multiple_choice", category: "definition", difficulty: "easy", question: "Şarta bağlı dallanma sağlayan temel yapı hangisidir?", options: ["if", "for", "while", "class"], answers: ["if"] },

    // --- Kod Boşluğu (Açık Uçlu - 20 Soru) ---
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Yeni bir nesne oluşturun:\n\nAraba bmw = _____ Araba();", answers: ["new"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Muş'un plaka kodunu tutun:\n\n_____ plaka = 49;", answers: ["int", "integer"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Metottan değer döndürün:\n\npublic int yas() {\n  _____ 25;\n}", answers: ["return"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Mantıksal tip tanımlayın:\n\n_____ calisiyorMu = true;", answers: ["boolean"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Herkese açık metot tanımlayın:\n\n_____ void baslat() { }", answers: ["public"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Eşitlik kontrolü yapın:\n\nif (sayi _____ 10) { }", answers: ["=="] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Döngüyü kırın:\n\nif (hata) { _____ ; }", answers: ["break"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Alt satıra geçerek ekrana yazdırın:\n\nSystem.out.____(\"Muş\");", answers: ["println"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Büyük eşit kontrolü:\n\nif (yas _____ 18) { }", answers: [">="] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Sınıf tanımlayın:\n\npublic _____ Kullanici { }", answers: ["class"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Metin tanımlayın:\n\n_____ isim = \"Muharrem\";", answers: ["String"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Ondalıklı sayı tanımlayın:\n\n_____ pi = 3.14;", answers: ["double"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Tek karakter tanımlayın:\n\n_____ not = 'A';", answers: ["char"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Değişkeni 1 artırın:\n\nsayi_____;", answers: ["++"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Değişkeni 1 azaltın:\n\nsayi_____;", answers: ["--"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Mod (bölümünden kalan) operatörünü yazın:\n\nint kalan = 10 _____ 3;", answers: ["%"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Eşit değilse kontrolü yapın:\n\nif (sifre _____ 123) { }", answers: ["!="] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Küçük eşit kontrolü yapın:\n\nif (puan _____ 100) { }", answers: ["<="] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Değer döndürmeyen metot:\n\npublic _____ durdur() { }", answers: ["void"] },
    { type: "text_input", category: "code_blank", difficulty: "easy", question: "Yanlış mantıksal değer atayın:\n\nboolean bittiMi = _____;", answers: ["false"] },

    // --- Yazım Hatası (Açık Uçlu - 20 Soru) ---
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Satırı düzeltin:\n\nSystem.out.println(\"Test\")", answers: ["System.out.println(\"Test\");"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nString city = 'Muş';", answers: ["String city = \"Muş\";"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Döngüyü düzeltin:\n\nfor(int i=0, i<5, i++)", answers: ["for(int i=0; i<5; i++)"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nyas+;", answers: ["yas++;", "yas+=1;"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nint[] numbers = {1, 2 3};", answers: ["int[] numbers = {1, 2, 3};"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nİnt yas = 20;", answers: ["int yas = 20;"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nif(a = 5) { }", answers: ["if(a == 5) { }", "if(a==5)"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nsystem.out.print(\"Selam\");", answers: ["System.out.print(\"Selam\");"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nString ad = \"Gürkan\" - \"Özkan\";", answers: ["String ad = \"Gürkan\" + \"Özkan\";"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nchar not = \"A\";", answers: ["char not = 'A';", "char not='A';"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nPublic class Test { }", answers: ["public class Test { }"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nboolean acik = True;", answers: ["boolean acik = true;"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nint 1sayi = 10;", answers: ["int sayi1 = 10;"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\ndouble pi = 3,14;", answers: ["double pi = 3.14;"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nString isim = Sogü;", answers: ["String isim = \"Sogü\";"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nwhile(x < 5] { }", answers: ["while(x < 5) { }"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nfor(int i=0; i<5; i++) ;", answers: ["for(int i=0; i<5; i++) { }", "for(int i=0; i<5; i++)"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nif (a > 10) then { }", answers: ["if (a > 10) { }"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nint hiz = 100", answers: ["int hiz = 100;"] },
    { type: "text_input", category: "syntax_error", difficulty: "easy", question: "Hatayı düzeltin:\n\nvoid metod() [ ]", answers: ["void metod() { }"] },

    // ==========================================
    // ORTA SEVİYE (MEDIUM) - TOPLAM 50 SORU
    // ==========================================
    // --- Tanım (Çoktan Seçmeli - 17 Soru) ---
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Veri gizleme işlemine OOP'de ne denir?", options: ["Kapsülleme", "Kalıtım", "Çok Biçimlilik", "Soyutlama"], answers: ["kapsülleme", "encapsulation"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Özellikleri alt sınıfa devralmaya OOP'de ne denir?", options: ["Kalıtım", "Soyutlama", "Kapsülleme", "Aşırı Yükleme"], answers: ["kalıtım", "inheritance"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Nesne oluşturulurken otomatik çalışan özel metot hangisidir?", options: ["Yapıcı Metot", "Statik Metot", "Void Metot", "Ana Metot"], answers: ["yapıcı metot", "constructor"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Aynı tipteki birden fazla veriyi tutan yapıya ne denir?", options: ["Dizi", "Değişken", "Nesne", "Sınıf"], answers: ["dizi", "array"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Doğrudan nesne üretilemeyen ana sınıf yapısına ne denir?", options: ["Soyut Sınıf", "Arayüz", "Statik Sınıf", "Final Sınıf"], answers: ["soyut sınıf", "abstract class", "abstract"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Paket isimlendirmede çakışmaları önlemek için hangi mantık kullanılır?", options: ["Ters (Reverse) Domain", "Düz", "Karmaşık", "Hiyerarşik"], answers: ["ters", "reverse"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Hataları yakalayıp yönettiğimiz blok yapısı nedir?", options: ["Try-Catch", "If-Else", "Switch-Case", "For-Each"], answers: ["try catch", "try-catch"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Metnin tamamını BÜYÜK harflere çeviren String metodu hangisidir?", options: ["toUpperCase", "toLowerCase", "length", "trim"], answers: ["touppercase", "touppercase()"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Koleksiyon elemanlarını sırayla gezmek için kullanılan gelişmiş döngü?", options: ["For-each", "While", "Do-while", "Switch"], answers: ["foreach", "for-each"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Sınıfın sadece tek bir nesnesinin oluşturulmasını sağlayan desen?", options: ["Singleton", "Factory", "Observer", "Builder"], answers: ["singleton"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Hangi anahtar kelime bir sınıfın miras alınmasını kesin olarak engeller?", options: ["final", "static", "private", "abstract"], answers: ["final"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Farklı dillere göre dallanma yapan en temiz kontrol yapısı hangisidir?", options: ["switch", "if", "for", "try"], answers: ["switch"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Klavyeden veri almak için kullanılan Java sınıfı hangisidir?", options: ["Scanner", "Printer", "Reader", "System"], answers: ["scanner"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Metin ifadelerinde baştaki ve sondaki boşlukları silen metot hangisidir?", options: ["trim()", "clean()", "strip()", "cut()"], answers: ["trim", "trim()"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Dizilerin kapasitesi oluşturulduktan sonra değiştirilebilir mi?", options: ["Hayır", "Evet", "Sadece String diziler", "Sadece int diziler"], answers: ["hayır", "hayir", "false"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Ondalıklı sayıyı yukarı doğru en yakın tam sayıya yuvarlayan metot?", options: ["Math.ceil()", "Math.floor()", "Math.round()", "Math.up()"], answers: ["math.ceil", "ceil"] },
    { type: "multiple_choice", category: "definition", difficulty: "medium", question: "Tarih ve saat tutmak için modern Java'da kullanılan sınıf hangisidir?", options: ["LocalDateTime", "Date", "Time", "Calendar"], answers: ["localdatetime", "localdate"] },

    // --- Kod Boşluğu (Açık Uçlu - 17 Soru) ---
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Sınıftan miras almak için kelimeyi yazın:\n\nclass A _____ B { }", answers: ["extends"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Değişkenin değerinin değiştirilememesi için:\n\npublic _____ String IP = \"1\";", answers: ["final"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Arayüz (Interface) uygulamak için:\n\nclass Sys _____ ILogin { }", answers: ["implements"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Döngüdeki o adımı atlayıp başa dönmek için:\n\nif(error) { _____ ; }", answers: ["continue"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Geriye hiçbir değer döndürmeyecekse:\n\npublic _____ calistir() { }", answers: ["void"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Klavyeden veri almak için sınıf:\n\n_____ input = new Scanner(System.in);", answers: ["Scanner"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Dizinin eleman sayısını veren komut:\n\nint boyut = takim._____;", answers: ["length"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Farklı durumlara göre dallanma yapan yapı:\n\n_____ (durum) { case 1: }", answers: ["switch"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Baştaki ve sondaki boşlukları silen metot:\n\nString temiz = isim.____();", answers: ["trim"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Ondalıklı sayıyı tam sayıya dönüştürme (Casting):\n\nint score = (_____) 85.9;", answers: ["int"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Hata fırlatabileceğini belirten imza kelimesi:\n\nvoid oku() _____ Exception { }", answers: ["throws"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "ArrayList nesnesi oluşturma:\n\nArrayList<String> liste = _____ ArrayList<>();", answers: ["new"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Scanner üzerinden metin okuma metodu:\n\nString isim = input.____();", answers: ["nextline", "next"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "İki metnin eşitliğini kontrol eden metot:\n\nif (s1._____(s2)) { }", answers: ["equals"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Sabit değer tanımlama:\n\npublic static _____ int MAX = 100;", answers: ["final"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "ArrayList'in boyutunu öğrenme metodu:\n\nint elemanSayisi = liste.____();", answers: ["size"] },
    { type: "text_input", category: "code_blank", difficulty: "medium", question: "Generics tanımlarken kullanılan harf:\n\nclass Kutu<____> { }", answers: ["t", "e", "k", "v"] },

    // --- Yazım Hatası (Açık Uçlu - 16 Soru) ---
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Hatayı düzelt:\n\npublic void main(String[] args)", answers: ["public static void main(String[] args)"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Hatayı düzelt:\n\ncatch (e) { }", answers: ["catch (Exception e) { }"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Hatayı düzelt:\n\nif (yas > 18 & yas < 30)", answers: ["if (yas > 18 && yas < 30) { }", "if(yas>18 && yas<30)"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Hatayı düzelt:\n\nint() numbers = new int(5);", answers: ["int[] numbers = new int[5];"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Hatayı düzelt:\n\npublic class Kong extend Titan { }", answers: ["public class Kong extends Titan { }"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Hatayı düzelt:\n\nfor(int i=0; i<10; i&&)", answers: ["for(int i=0; i<10; i++)"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Hatayı düzelt:\n\nif (not isTrue)", answers: ["if (!isTrue)", "if(!isTrue)"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Hatayı düzelt:\n\nPackage com.sogu.ai;", answers: ["package com.sogu.ai;"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Sınır aşımı hatasını düzeltin:\n\nfor(int i=0; i<=dizi.length; i++)", answers: ["for(int i=0; i<dizi.length; i++)"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Metot gövdesini başlatmak için parantezi düzeltin:\n\npublic void calistir() (", answers: ["public void calistir() {"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "ArrayList eleman ekleme hatasını düzeltin:\n\nliste.insert(\"Test\");", answers: ["liste.add(\"Test\");"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Foreach döngüsü işaretini düzeltin:\n\nfor (String isim ; isimler)", answers: ["for (String isim : isimler)"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Eşitlik atamasını düzeltin:\n\nint x == 5;", answers: ["int x = 5;"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Boolean kontrolünü düzeltin:\n\nif(isRunning == \"true\")", answers: ["if(isRunning == true)", "if(isRunning)"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Büyük/Küçük harf metodunu düzeltin:\n\nisim.equalsignorecase(\"Ali\");", answers: ["isim.equalsIgnoreCase(\"Ali\");"] },
    { type: "text_input", category: "syntax_error", difficulty: "medium", question: "Soyut sınıf tanımlama hatasını düzeltin:\n\npublic abstract nesne { }", answers: ["public abstract class nesne { }"] },


    // ==========================================
    // ZOR SEVİYE (HARD) - TOPLAM 40 SORU
    // ==========================================
    // --- Tanım (Çoktan Seçmeli - 15 Soru) ---
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Miras alınan metodu alt sınıfta yeniden yazmaya ne denir?", options: ["Ezme (Override)", "Aşırı Yükleme", "Gizleme", "Kalıtım"], answers: ["ezme", "override"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Farklı parametrelerle aynı isimli metodu tekrar tanımlamaya ne denir?", options: ["Aşırı Yükleme (Overload)", "Ezme (Override)", "Soyutlama", "Kapsülleme"], answers: ["aşırı yükleme", "overload"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Bir nesnenin farklı şekillerde davranabilme yeteneğine ne denir?", options: ["Çok Biçimlilik", "Kalıtım", "Arayüz", "Paket"], answers: ["çok biçimlilik", "polymorphism"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Sadece soyut metod imzaları barındıran şablona ne denir?", options: ["Arayüz (Interface)", "Soyut Sınıf", "Statik Sınıf", "Anonim Sınıf"], answers: ["arayüz", "interface"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Aynı anda birden fazla işlemin paralel olarak çalıştırılmasını sağlayan yapı?", options: ["Thread", "Stream", "Socket", "Generic"], answers: ["thread", "multithreading"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Anahtar-Değer (Key-Value) çifti şeklinde veri tutan koleksiyon?", options: ["Map (HashMap)", "ArrayList", "HashSet", "LinkedList"], answers: ["map", "hashmap"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Bir metodun kendi kendini tekrar tekrar çağırması işlemine ne denir?", options: ["Recursive (Özyineleme)", "Iteration", "Loop", "Callback"], answers: ["recursive", "özyineleme", "recursion"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Nesnelerin ağ üzerinden gönderilebilmesi için bayt dizisine dönüştürülmesi?", options: ["Serileştirme", "Kapsülleme", "Şifreleme", "Derleme"], answers: ["serialization", "serileştirme"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Bütün hataların (Exception ve Error) atası olan en tepe sınıf hangisidir?", options: ["Throwable", "RuntimeException", "Object", "Exception"], answers: ["throwable"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Java'da referans tipli değişkenlerin bellekte tutulduğu bölge?", options: ["Heap (Yığın)", "Stack (Yığıt)", "Cache", "Register"], answers: ["heap", "yığın"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Derleme zamanında (Compile-time) zorunlu olarak kontrol edilen hatalara ne denir?", options: ["Checked Exception", "Unchecked", "Error", "Bug"], answers: ["checked exception", "checked"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Değer tipli (ilkel) değişkenlerin bellekte tutulduğu bölge neresidir?", options: ["Stack (Yığıt)", "Heap", "Ram", "Disk"], answers: ["stack", "yığıt"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Arayüz (Interface) içindeki metotların gövdesini yazabilmek için başlarına ne eklenir?", options: ["default", "static", "public", "void"], answers: ["default"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Java'da her sınıfın gizlice (otomatik olarak) miras aldığı en tepe ata sınıf nedir?", options: ["Object", "Main", "System", "Class"], answers: ["object"] },
    { type: "multiple_choice", category: "definition", difficulty: "hard", question: "Nesne serileştirilirken, bir değişkenin kaydedilmesini engellemek için hangi kelime kullanılır?", options: ["transient", "volatile", "static", "final"], answers: ["transient"] },

    // --- Kod Boşluğu (Açık Uçlu - 15 Soru) ---
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Aynı paket veya alt sınıflardan erişilebilsin:\n\n_____ InfoCard card;", answers: ["protected"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Sınıfa ait (nesneye değil) değişken:\n\npublic _____ int count = 0;", answers: ["static"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Üst sınıfın yapıcısına erişim sağlamak için:\n\npublic Student() { _____(name); }", answers: ["super"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Sabit verilerden oluşan bir grup tanımlamak için:\n\npublic _____ Renkler { KIRMIZI, MAVİ }", answers: ["enum"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Try-catch bloklarında kesin çalışan kapanış bloğu:\n\n_____ { System.out.println(\"Bitti\"); }", answers: ["finally"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Çok büyük tam sayıları tutmak için veri tipi:\n\n_____ nufus = 8000000000L;", answers: ["long"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Bilerek bir hata fırlatmak için kelime:\n\n_____ new Exception(\"Hata!\");", answers: ["throw"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Çalışma anında nesnenin sınıfını bulmak için metot:\n\nobj.____();", answers: ["getclass", "getclass()"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Metoda sadece bir Thread'in girmesini kilitleyen kelime:\n\npublic _____ void kaydet() { }", answers: ["synchronized"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Sınıfın serileştirilebilmesi için implement edilen interface:\n\nclass Kutu implements ________ { }", answers: ["serializable"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "switch-case yapısında varsayılan bloğun adı:\n\n_____ : System.out.println(\"Hiçbiri\");", answers: ["default"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Kendi sınıfındaki diğer yapıcı metodu (constructor) çağırmak için:\n\n_____(name, age);", answers: ["this"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Sınıfın kopyalanabilmesi (Clone) için implement edilen interface:\n\nclass Kutu implements ________ { }", answers: ["cloneable"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Mevcut Thread'i belirli bir süre uyutmak için:\n\nThread._____(1000);", answers: ["sleep"] },
    { type: "text_input", category: "code_blank", difficulty: "hard", question: "Dosyadan satır satır okumak için FileReader'ı sarmalayan sınıf:\n\n_____ br = new BufferedReader(...);", answers: ["BufferedReader"] },

    // --- Yazım Hatası (Açık Uçlu - 10 Soru) ---
    { type: "text_input", category: "syntax_error", difficulty: "hard", question: "Atama hatasını düzeltin:\n\nif (yas = 18) { }", answers: ["if (yas == 18) {", "if(yas==18)"] },
    { type: "text_input", category: "syntax_error", difficulty: "hard", question: "Dizinin ilk elemanına erişimi düzeltin:\n\nString player = team(0);", answers: ["String player = team[0];"] },
    { type: "text_input", category: "syntax_error", difficulty: "hard", question: "Nesne üretimindeki eksikliği tamamlayın:\n\nPresentation p = Presentation();", answers: ["Presentation p = new Presentation();"] },
    { type: "text_input", category: "syntax_error", difficulty: "hard", question: "Metot ezme etiketini düzeltin:\n\nOverride public void yaz() {}", answers: ["@Override public void yaz() {}", "@Override\npublic void yaz() {}"] },
    { type: "text_input", category: "syntax_error", difficulty: "hard", question: "Metin karşılaştırmasındaki hatayı düzeltin:\n\nif (isim == \"Gürkan\")", answers: ["if (isim.equals(\"Gürkan\"))", "if(isim.equals(\"Gürkan\"))"] },
    { type: "text_input", category: "syntax_error", difficulty: "hard", question: "Üst sınıf yapıcısını çağırırken hatayı düzeltin:\n\nsupper();", answers: ["super();"] },
    { type: "text_input", category: "syntax_error", difficulty: "hard", question: "Generics parantez hatasını düzeltin:\n\npublic class Kutu{T} { }", answers: ["public class Kutu<T> { }"] },
    { type: "text_input", category: "syntax_error", difficulty: "hard", question: "Soyut metodun gövdesi olamaz, düzeltin:\n\npublic abstract void hesapla() { }", answers: ["public abstract void hesapla();"] },
    { type: "text_input", category: "syntax_error", difficulty: "hard", question: "ArrayList Generic ilkel veri tipi hatasını düzeltin:\n\nArrayList<int> list = new ArrayList<>();", answers: ["ArrayList<Integer> list = new ArrayList<>();"] },
    { type: "text_input", category: "syntax_error", difficulty: "hard", question: "Scanner parametresindeki eksikliği düzeltin:\n\nScanner sc = new Scanner();", answers: ["Scanner sc = new Scanner(System.in);"] }
];

// ==========================================
// 2. OYUN DEĞİŞKENLERİ
// ==========================================
let currentUser = "";
let currentDifficulty = "easy";
let currentQuestions = [];
let currentIndex = 0;
let currentScore = 0;
let comboCount = 0; // YENİ: Seri (Ateş) Sayacı
let selectedMultipleChoiceAnswer = "";
let selectedMultipleChoiceBtn = null;

let joker50Used = false;
let jokerPassUsed = false;
let jokerSoguUsed = false;

// ==========================================
// 3. SES MOTORU (Web Audio API)
// ==========================================
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function initAudio() {
    if (!audioCtx) { audioCtx = new AudioContext(); }
    if (audioCtx.state === 'suspended') { audioCtx.resume(); }
}

function playSound(type) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    if (type === 'correct') {
        osc.type = 'sine'; osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); osc.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.1); gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime); gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5); osc.start(); osc.stop(audioCtx.currentTime + 0.5);
    } else if (type === 'wrong') {
        osc.type = 'sawtooth'; osc.frequency.setValueAtTime(150, audioCtx.currentTime); osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.3); gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime); gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3); osc.start(); osc.stop(audioCtx.currentTime + 0.3);
    } else if (type === 'victory') {
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => { const o = audioCtx.createOscillator(); const g = audioCtx.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(freq, audioCtx.currentTime + (i * 0.1)); o.connect(g); g.connect(audioCtx.destination); g.gain.setValueAtTime(0, audioCtx.currentTime + (i * 0.1)); g.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + (i * 0.1) + 0.05); g.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + (i * 0.1) + 0.5); o.start(audioCtx.currentTime + (i * 0.1)); o.stop(audioCtx.currentTime + (i * 0.1) + 0.5); });
    } else if (type === 'gs') {
        // YENİ: Şampiyonluk Melodisi (Kısa Fanfar)
        [261.63, 329.63, 392.00, 523.25].forEach((freq, i) => { const o = audioCtx.createOscillator(); const g = audioCtx.createGain(); o.type = 'square'; o.frequency.setValueAtTime(freq, audioCtx.currentTime + (i * 0.15)); o.connect(g); g.connect(audioCtx.destination); g.gain.setValueAtTime(0, audioCtx.currentTime + (i * 0.15)); g.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + (i * 0.15) + 0.05); g.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + (i * 0.15) + 0.3); o.start(audioCtx.currentTime + (i * 0.15)); o.stop(audioCtx.currentTime + (i * 0.15) + 0.3); });
    }
}

// ==========================================
// 4. MODAL (UYARI KUTUSU)
// ==========================================
function showModal(title, message, type = "error") {
    const modalTitle = document.getElementById('modal-title');
    modalTitle.innerText = title; document.getElementById('modal-message').innerText = message;
    modalTitle.style.color = type === "error" ? "var(--error-red)" : "var(--accent-green)";
    document.getElementById('custom-modal').style.display = 'flex';
}
function closeModal() { document.getElementById('custom-modal').style.display = 'none'; }

// ==========================================
// 5. EVENT LISTENERS
// ==========================================
document.getElementById('submit-login-btn').addEventListener('click', startQuiz);
document.getElementById('submit-answer-btn').addEventListener('click', checkAnswer);
document.getElementById('next-question-btn').addEventListener('click', nextQuestion);
document.getElementById('play-again-btn').addEventListener('click', () => location.reload());

document.addEventListener('keydown', function (e) {
    const loginScreen = document.getElementById('login-screen'); const quizScreen = document.getElementById('quiz-screen'); const resultScreen = document.getElementById('result-screen'); const customModal = document.getElementById('custom-modal');
    if (customModal.style.display === 'flex' && e.key === 'Enter') { closeModal(); return; }
    if (loginScreen.style.display === 'block' && e.key === 'Enter') { e.preventDefault(); startQuiz(); return; }
    if (resultScreen.style.display === 'block' && e.key === 'Enter') { e.preventDefault(); location.reload(); return; }
    if (quizScreen.style.display === 'block') {
        const q = currentQuestions[currentIndex];
        if (e.key === 'Enter') { e.preventDefault(); if (document.getElementById('submit-answer-btn').style.display !== 'none') checkAnswer(); else if (document.getElementById('next-question-btn').style.display !== 'none') nextQuestion(); return; }
        if (q && q.type === "multiple_choice" && e.key >= '1' && e.key <= '4') { const options = Array.from(document.querySelectorAll('.option-btn')).filter(btn => !btn.classList.contains('hidden-by-joker')); const index = parseInt(e.key) - 1; if (options[index] && !options[index].classList.contains('disabled')) options[index].click(); }
    }
});

// ==========================================
// 6. JOKER BUTONLARI
// ==========================================
document.getElementById('joker-50-btn').addEventListener('click', function () {
    if (joker50Used) return; if (document.getElementById('submit-answer-btn').style.display === 'none') return;
    const q = currentQuestions[currentIndex];
    if (q.type !== "multiple_choice") { showModal("Uyarı", "Bu joker sadece çoktan seçmeli (Tanım) sorularda kullanılabilir!"); return; }
    let hiddenCount = 0;
    document.querySelectorAll('.option-btn').forEach(btn => {
        let rawText = btn.getAttribute("data-text").replace(/\s+/g, '').toLowerCase();
        let ansArrayClean = q.answers.map(a => a.replace(/\s+/g, '').toLowerCase());
        if (!ansArrayClean.includes(rawText) && hiddenCount < 2) { btn.classList.add('hidden-by-joker'); hiddenCount++; }
    });
    joker50Used = true; this.classList.add("used"); this.innerText = "❌ %50 Kullanıldı";
});

document.getElementById('joker-sogu-btn').addEventListener('click', function () {
    if (jokerSoguUsed) return; if (document.getElementById('submit-answer-btn').style.display === 'none') return;
    const q = currentQuestions[currentIndex]; let ipucu = "";
    if (q.type === "multiple_choice") ipucu = "Doğru cevap '" + q.answers[0].charAt(0).toUpperCase() + "' harfi ile başlıyor...";
    else if (q.category === "code_blank") ipucu = "Aradığın kod/kelime tam " + q.answers[0].length + " karakter uzunluğunda.";
    else if (q.category === "syntax_error") ipucu = "Noktalama işaretlerine, parantezlere, tırnaklara veya büyük/küçük harf yazımına çok dikkat et.";
    showModal("🤖 Sogü Diyor ki:", ipucu, "success"); jokerSoguUsed = true; this.classList.add("used"); this.innerText = "❌ Sogü Kullanıldı";
});

document.getElementById('joker-pass-btn').addEventListener('click', function () {
    if (jokerPassUsed) return; if (document.getElementById('submit-answer-btn').style.display === 'none') return;
    jokerPassUsed = true; this.classList.add("used"); this.innerText = "❌ Pas Kullanıldı";

    comboCount = 0; // Pas geçince seri bozulur!
    document.getElementById('combo-badge').style.display = 'none';

    const feedback = document.getElementById('feedback-msg'); feedback.innerText = "Soru pas geçildi! Puan alınamadı ve Serin Bozuldu! ⏭️"; feedback.style.color = "var(--joker-gold)";
    document.getElementById('submit-answer-btn').style.display = 'none'; document.getElementById('next-question-btn').style.display = 'block';
    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.add('disabled')); document.getElementById('answer-input').disabled = true; document.getElementById('next-question-btn').focus();
});

// ==========================================
// 7. ANA OYUN FONKSİYONLARI
// ==========================================
function startQuiz() {
    initAudio(); // Tarayıcının ses kilidini aç

    const username = document.getElementById('username-input').value.trim();
    const selectedDifficulty = document.getElementById('difficulty-select').value;

    if (!username) { showModal("Eksik Bilgi", "Kullanıcı adı boş bırakılamaz!"); return; }
    if (username.length < 2) { showModal("Hatalı Giriş", "Kullanıcı adı en az 2 harf olmalıdır!"); return; }

    currentUser = username;
    currentDifficulty = selectedDifficulty;
    currentQuestions = [];
    currentScore = 0;
    comboCount = 0; // Seri sıfırlandı

    // YENİ: SÜRPRİZ YUMURTA (Easter Egg) KONTROLÜ - SES BURADA ÇALINACAK
    document.body.classList.remove('theme-gs');
    document.getElementById('combo-badge').style.display = 'none';

    // Eğer GS yazdıysa, diğer işlemlere geçmeden HEMEN marşı çal
    if (currentUser.toLowerCase() === 'galatasaray' || currentUser.toLowerCase() === 'gs') {
        let mars = new Audio('gs.mp3');
        mars.volume = 0.5; // Ses çok patlamasın diye %50 seviyesine çektik
        mars.play();
        document.body.classList.add('theme-gs');
        showModal("💛❤️ Sürpriz Kilit Açıldı!", "Şampiyon Galatasaray teması aktif edildi. Başarılar!", "success");
    }

    joker50Used = false; jokerPassUsed = false; jokerSoguUsed = false;
    let j50 = document.getElementById('joker-50-btn'); if (j50) { j50.classList.remove('used'); j50.innerText = "🃏 %50"; }
    let jSogu = document.getElementById('joker-sogu-btn'); if (jSogu) { jSogu.classList.remove('used'); jSogu.innerText = "🤖 Sogü"; }
    let jPass = document.getElementById('joker-pass-btn'); if (jPass) { jPass.classList.remove('used'); jPass.innerText = "⏭️ Pas"; }

    let targetCounts = { def: 0, code: 0, syn: 0 }; let pointsPerQ = 0;
    if (selectedDifficulty === 'easy') { targetCounts = { def: 4, code: 4, syn: 4 }; pointsPerQ = 100 / 12; }
    else if (selectedDifficulty === 'medium') { targetCounts = { def: 4, code: 3, syn: 3 }; pointsPerQ = 100 / 10; }
    else if (selectedDifficulty === 'hard') { targetCounts = { def: 3, code: 3, syn: 2 }; pointsPerQ = 100 / 8; }

    let foundAll = true;
    [{ name: 'definition', count: targetCounts.def }, { name: 'code_blank', count: targetCounts.code }, { name: 'syntax_error', count: targetCounts.syn }].forEach(c => {
        let pool = questionBank.filter(q => q.category === c.name && q.difficulty === selectedDifficulty).sort(() => 0.5 - Math.random());
        let selected = pool.slice(0, c.count); if (selected.length < c.count) foundAll = false;
        selected.forEach(q => { currentQuestions.push({ ...q, dynamicPoints: pointsPerQ }); });
    });

    if (!foundAll || currentQuestions.length === 0) { showModal("Sistem Hatası", "Havuzda yeterli soru yok! Yöneticiye bildirin."); return; }

    currentQuestions = currentQuestions.sort(() => 0.5 - Math.random());
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('quiz-screen').style.display = 'block';
    document.getElementById('player-name').innerText = `👤 ${currentUser}`;
    document.getElementById('live-score').innerHTML = `Puan: 0 <span id="combo-badge" style="display: none;">🔥 COMBO!</span>`;

    currentIndex = 0;
    loadQuestion();
}

function loadQuestion() {
    const q = currentQuestions[currentIndex]; const qBox = document.getElementById('question-text'); const diffBadge = document.getElementById('difficulty-badge'); const catBadge = document.getElementById('category-badge'); const input = document.getElementById('answer-input'); const optionsContainer = document.getElementById('options-container'); const progressFill = document.getElementById('progress-fill'); const submitBtn = document.getElementById('submit-answer-btn');
    document.getElementById('feedback-msg').innerText = ""; document.getElementById('next-question-btn').style.display = 'none'; selectedMultipleChoiceAnswer = ""; selectedMultipleChoiceBtn = null;
    document.getElementById('question-counter').innerText = `Soru: ${currentIndex + 1} / ${currentQuestions.length}`; progressFill.style.width = `${((currentIndex) / currentQuestions.length) * 100}%`;
    qBox.innerText = q.question;

    let displayPts = q.dynamicPoints % 1 === 0 ? q.dynamicPoints : q.dynamicPoints.toFixed(1);
    diffBadge.innerText = q.difficulty === 'easy' ? `Kolay (Soru Başı ${displayPts} Puan)` : q.difficulty === 'medium' ? `Orta (Soru Başı ${displayPts} Puan)` : `Zor (Soru Başı ${displayPts} Puan)`;
    diffBadge.className = `badge ${q.difficulty}`;
    catBadge.innerText = q.category === 'definition' ? 'Tanım (1-2-3-4)' : q.category === 'code_blank' ? 'Kod Boşluğu (Yazılı)' : 'Yazım Hatası (Yazılı)';

    if (q.type === "multiple_choice") {
        input.style.display = "none"; optionsContainer.style.display = "grid"; optionsContainer.innerHTML = ""; submitBtn.style.display = "none";
        [...q.options].sort(() => 0.5 - Math.random()).forEach((opt, i) => {
            const btn = document.createElement("button"); btn.className = "option-btn"; btn.innerHTML = `<span style="opacity:0.5; font-size:12px; margin-right:8px;">${i + 1}.</span>${opt}`; btn.setAttribute("data-text", opt); btn.onclick = () => selectOption(btn, opt); optionsContainer.appendChild(btn);
        });
    } else { optionsContainer.style.display = "none"; input.style.display = "block"; input.value = ""; input.disabled = false; submitBtn.style.display = "block"; input.focus(); }
}

function selectOption(clickedBtn, optText) {
    if (document.getElementById('submit-answer-btn').style.display === 'none' && document.getElementById('next-question-btn').style.display === 'block') return;
    document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected')); clickedBtn.classList.add('selected'); selectedMultipleChoiceAnswer = optText; selectedMultipleChoiceBtn = clickedBtn; document.getElementById('submit-answer-btn').style.display = 'block';
}

function checkAnswer() {
    const q = currentQuestions[currentIndex]; const feedback = document.getElementById('feedback-msg'); let userAnswer = "";
    if (q.type === "multiple_choice") {
        if (!selectedMultipleChoiceAnswer) return;
        userAnswer = selectedMultipleChoiceAnswer.replace(/\s+/g, '').toLowerCase();
        document.querySelectorAll('.option-btn').forEach(btn => { btn.classList.add('disabled'); btn.onclick = null; });
    } else {
        const input = document.getElementById('answer-input');
        if (!input.value.trim()) { feedback.innerText = "Lütfen bir cevap yazın!"; feedback.style.color = "var(--accent-green)"; playSound('wrong'); return; }
        userAnswer = input.value.replace(/\s+/g, '').toLowerCase(); input.disabled = true;
    }

    document.getElementById('submit-answer-btn').style.display = 'none';
    const isCorrect = q.answers.some(ans => ans.replace(/\s+/g, '').toLowerCase() === userAnswer);

    if (isCorrect) {
        playSound('correct');
        comboCount++; // Seri arttı!

        // YENİ: COMBO ÇARPANI (3 ve üzeri peş peşe doğruda 1.5 kat puan)
        let multiplier = comboCount >= 3 ? 1.5 : 1;
        let earnedPoints = q.dynamicPoints * multiplier;
        currentScore += earnedPoints;

        let comboText = comboCount >= 3 ? ` (+1.5x Seri Çarpanı!)` : "";
        feedback.innerText = `Doğru! +${earnedPoints.toFixed(1)} Puan${comboText} ✅`;
        feedback.style.color = "var(--accent-green)";

        // Ekranda rozeti göster
        if (comboCount >= 3) {
            document.getElementById('combo-badge').style.display = 'inline-block';
            document.getElementById('combo-badge').innerText = `🔥 ${comboCount}X SERİ!`;
        }

        let currentDisplayScore = currentScore % 1 === 0 ? currentScore : currentScore.toFixed(1);
        document.getElementById('live-score').innerHTML = `Puan: ${currentDisplayScore} <span id="combo-badge" style="display: ${comboCount >= 3 ? 'inline-block' : 'none'};">🔥 ${comboCount}X SERİ!</span>`;

        if (q.type === "multiple_choice" && selectedMultipleChoiceBtn) { selectedMultipleChoiceBtn.style.backgroundColor = "var(--accent-green)"; selectedMultipleChoiceBtn.style.color = "#000"; }
    } else {
        playSound('wrong');
        comboCount = 0; // Yanlış bildi, ateş söndü!
        document.getElementById('combo-badge').style.display = 'none';

        feedback.innerText = `Yanlış! Doğru cevap: ${q.answers[0]} ❌`;
        feedback.style.color = "var(--error-red)";

        if (q.type === "multiple_choice" && selectedMultipleChoiceBtn) {
            selectedMultipleChoiceBtn.style.backgroundColor = "var(--error-red)"; selectedMultipleChoiceBtn.style.color = "#fff";
            document.querySelectorAll('.option-btn').forEach(btn => {
                let rawText = btn.getAttribute("data-text").replace(/\s+/g, '').toLowerCase();
                if (q.answers.map(a => a.replace(/\s+/g, '').toLowerCase()).includes(rawText)) { btn.style.borderColor = "var(--accent-green)"; btn.style.color = "var(--accent-green)"; }
            });
        }
    }

    document.getElementById('progress-fill').style.width = `${((currentIndex + 1) / currentQuestions.length) * 100}%`;
    document.getElementById('next-question-btn').style.display = 'block'; document.getElementById('next-question-btn').focus();
}

function nextQuestion() {
    currentIndex++; if (currentIndex < currentQuestions.length) loadQuestion(); else endQuiz();
}

function endQuiz() {
    document.getElementById('quiz-screen').style.display = 'none'; document.getElementById('result-screen').style.display = 'block';

    let finalScore = Math.round(currentScore);
    // Combo yüzünden 100'ü geçebilir, sınırı kaldıralım mı? Bence kalsın, ekstra puan şov olsun!

    document.getElementById('score-correct').innerText = "Test Bitti!";
    document.getElementById('score-total').innerText = `${finalScore} Puan`; // 100 üzerinden ibaresini kaldırdık çünkü combolarla uçabilir

    if (finalScore >= 50) {
        playSound('victory');
        var duration = 3 * 1000; var end = Date.now() + duration;
        (function frame() { confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#1DB954', '#ffffff'] }); confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#1DB954', '#ffffff'] }); if (Date.now() < end) requestAnimationFrame(frame); }());
    }

    saveToLeaderboard(finalScore, currentDifficulty); showLeaderboard(currentDifficulty);
}

// ==========================================
// 8. LİDERLİK TABLOLARI
// ==========================================
function saveToLeaderboard(finalScore, difficulty) {
    let storageKey = 'oopLeaderboard_' + difficulty;
    let leaderboard = JSON.parse(localStorage.getItem(storageKey)) || [];
    leaderboard.push({ name: currentUser, score: finalScore });
    leaderboard.sort((a, b) => b.score - a.score);
    localStorage.setItem(storageKey, JSON.stringify(leaderboard));
}

function showLeaderboard(difficulty) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    let activeTabBtn = document.getElementById('tab-' + difficulty); if (activeTabBtn) activeTabBtn.classList.add('active');
    let storageKey = 'oopLeaderboard_' + difficulty; const leaderboard = JSON.parse(localStorage.getItem(storageKey)) || []; const listDiv = document.getElementById('leaderboard-list'); listDiv.innerHTML = "";
    if (leaderboard.length === 0) { listDiv.innerHTML = `<div style="text-align:center; color:var(--text-sub); padding:15px; font-size:14px;">Bu modda henüz kayıt yok.</div>`; return; }
    leaderboard.slice(0, 5).forEach((entry, index) => {
        const div = document.createElement('div'); div.className = 'leaderboard-item';
        let rankText = index === 0 ? `🥇 1. ${entry.name}` : index === 1 ? `🥈 2. ${entry.name}` : index === 2 ? `🥉 3. ${entry.name}` : `${index + 1}. ${entry.name}`;
        div.innerHTML = `<span>${rankText}</span> <span style="color: var(--accent-green);">${entry.score} Puan</span>`; listDiv.appendChild(div);
    });
}