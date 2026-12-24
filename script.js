document.addEventListener("DOMContentLoaded", function () {
    var ornekGeziler = [
        {
            id: 1,
            baslik: "Tarihi Yarımada ve Galata Turu",
            sehir: "İstanbul",
            tarih: "2026-05-15",
            resim: "img/istanbul.jpg",
            yerler: "Ayasofya ve Sultanahmet Meydanı, Mısır Çarşısı yürüyüşü, Galata Köprüsü üzerinden Karaköy sahiline geçiş, Galata Kulesi çevresi ve sokak keşfi",
            notlar: "Sabah erken saatlerde Sultanahmet Meydanı'nda yürüyüşe başlayıp Gülhane Parkı üzerinden Eminönü'ne indik. Mısır Çarşısı'ndaki baharat kokuları eşliğinde kısa bir moladan sonra Galata Köprüsü'nü yürüyerek Karaköy'e geçtik. Yürüyüş için mutlaka rahat ayakkabı tercih edin."
        },
        {
            id: 2,
            baslik: "Kapadokya Balon ve Vadi Keşfi",
            sehir: "Nevşehir",
            tarih: "2026-08-22",
            resim: "img/kapadokya.jpg",
            yerler: "Göreme Açık Hava Müzesi, Kızılçukur Vadisi, Uçhisar Kalesi",
            notlar: "Gün doğumunda Göreme'de balonları izlemek ve ardından Kızılçukur Vadisi'nde gün batımı yürüyüşü yapmak unutulmazdı."
        }
    ];

    function gezileriGetir() {
        var kayitli = localStorage.getItem("rotam_geziler");
        if (kayitli === null) {
            localStorage.setItem("rotam_geziler", JSON.stringify(ornekGeziler));
            return ornekGeziler.slice();
        }
        try {
            return JSON.parse(kayitli);
        } catch (hata) {
            localStorage.setItem("rotam_geziler", JSON.stringify(ornekGeziler));
            return ornekGeziler.slice();
        }
    }

    function gezileriKaydet(geziListesi) {
        try {
            localStorage.setItem("rotam_geziler", JSON.stringify(geziListesi));
            return true;
        } catch (hata) {
            return false;
        }
    }

    function tarihiFormatla(tarihMetni) {
        var aylar = [
            "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
            "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
        ];
        if (!tarihMetni || tarihMetni.indexOf("-") === -1) {
            return tarihMetni;
        }
        var parcalar = tarihMetni.split("-");
        if (parcalar.length !== 3) {
            return tarihMetni;
        }
        var yil = parcalar[0];
        var ayIndex = Number(parcalar[1]) - 1;
        var gun = Number(parcalar[2]);
        if (isNaN(ayIndex) || ayIndex < 0 || ayIndex > 11 || isNaN(gun)) {
            return tarihMetni;
        }
        return gun + " " + aylar[ayIndex] + " " + yil;
    }

    function tarihGecerliMi(tarihMetni) {
        if (!tarihMetni || tarihMetni.indexOf("-") === -1) {
            return false;
        }
        var parcalar = tarihMetni.split("-");
        if (parcalar.length !== 3) {
            return false;
        }
        var yil = Number(parcalar[0]);
        var ay = Number(parcalar[1]);
        var gun = Number(parcalar[2]);
        if (isNaN(yil) || isNaN(ay) || isNaN(gun) || yil < 1000) {
            return false;
        }
        var tarihNesnesi = new Date(yil, ay - 1, gun);
        return (
            tarihNesnesi.getFullYear() === yil &&
            tarihNesnesi.getMonth() === ay - 1 &&
            tarihNesnesi.getDate() === gun
        );
    }

    function epostaGecerliMi(eposta) {
        var atYeri = eposta.indexOf("@");
        var noktaYeri = eposta.lastIndexOf(".");
        if (eposta === "" || eposta.indexOf(" ") !== -1) {
            return false;
        }
        if (atYeri < 1 || noktaYeri <= atYeri + 1 || noktaYeri === eposta.length - 1) {
            return false;
        }
        return true;
    }

    function hatalariTemizle(formEl) {
        var eskiHatalar = formEl.querySelectorAll(".js-hata");
        for (var a = 0; a < eskiHatalar.length; a++) {
            eskiHatalar[a].parentNode.removeChild(eskiHatalar[a]);
        }
        var eskiBildirimler = formEl.parentNode.querySelectorAll(".js-bildirim");
        for (var b = 0; b < eskiBildirimler.length; b++) {
            eskiBildirimler[b].parentNode.removeChild(eskiBildirimler[b]);
        }
    }

    function hataGoster(inputEl, mesaj) {
        var yazi = document.createElement("span");
        yazi.className = "js-hata";
        yazi.textContent = mesaj;
        yazi.style.color = "#b91c1c";
        yazi.style.fontSize = "13px";
        yazi.style.marginTop = "4px";
        inputEl.parentNode.appendChild(yazi);
    }

    function bildirimGoster(formEl, mesaj, basariliMi) {
        var kutu = document.createElement("div");
        kutu.className = "js-bildirim";
        kutu.setAttribute("role", "alert");
        kutu.textContent = mesaj;
        kutu.style.marginTop = "15px";
        kutu.style.padding = "12px";
        kutu.style.borderRadius = "5px";
        kutu.style.fontSize = "14px";
        kutu.style.fontWeight = "bold";
        if (basariliMi) {
            kutu.style.backgroundColor = "#d4edda";
            kutu.style.color = "#155724";
            kutu.style.border = "1px solid #c3e6cb";
        } else {
            kutu.style.backgroundColor = "#f8d7da";
            kutu.style.color = "#842029";
            kutu.style.border = "1px solid #f5c2c7";
        }
        formEl.parentNode.appendChild(kutu);
    }

    var geziGrid = document.querySelector(".gezi-grid");
    var sehirFiltre = document.getElementById("sehir-filtre");

    if (geziGrid !== null && sehirFiltre !== null) {
        function filtreSecenekleriniGuncelle() {
            var oncekiSecim = sehirFiltre.value || "hepsi";
            var geziler = gezileriGetir();
            var sehirler = [];
            var kucukSehirler = [];

            for (var i = 0; i < geziler.length; i++) {
                var sehirAdi = geziler[i].sehir.trim();
                var kucukAd = sehirAdi.toLocaleLowerCase("tr");
                if (sehirAdi !== "" && kucukSehirler.indexOf(kucukAd) === -1) {
                    kucukSehirler.push(kucukAd);
                    sehirler.push(sehirAdi);
                }
            }

            sehirFiltre.innerHTML = "";

            var tumSecenek = document.createElement("option");
            tumSecenek.value = "hepsi";
            tumSecenek.textContent = "Tüm Şehirler";
            sehirFiltre.appendChild(tumSecenek);

            var secimVarMi = oncekiSecim === "hepsi";

            for (var j = 0; j < sehirler.length; j++) {
                var secenek = document.createElement("option");
                secenek.value = sehirler[j];
                secenek.textContent = sehirler[j];
                sehirFiltre.appendChild(secenek);

                if (sehirler[j].toLocaleLowerCase("tr") === oncekiSecim.toLocaleLowerCase("tr")) {
                    secimVarMi = true;
                    oncekiSecim = sehirler[j];
                }
            }

            sehirFiltre.value = secimVarMi ? oncekiSecim : "hepsi";
        }

        function geziSil(silinecekId) {
            var onay = confirm("Bu gezi kaydını silmek istediğinize emin misiniz?");
            if (!onay) {
                return;
            }
            var geziler = gezileriGetir();
            var yeniListe = [];

            for (var s = 0; s < geziler.length; s++) {
                if (Number(geziler[s].id) !== silinecekId) {
                    yeniListe.push(geziler[s]);
                }
            }

            gezileriKaydet(yeniListe);
            filtreSecenekleriniGuncelle();
            kartlariGoster(sehirFiltre.value);
        }

        function kartlariGoster(secilenSehir) {
            var geziler = gezileriGetir();
            geziGrid.innerHTML = "";
            var bulunanSayi = 0;

            for (var k = 0; k < geziler.length; k++) {
                var gezi = geziler[k];

                if (secilenSehir !== "hepsi" && gezi.sehir.toLocaleLowerCase("tr") !== secilenSehir.toLocaleLowerCase("tr")) {
                    continue;
                }

                bulunanSayi++;

                var kart = document.createElement("article");
                kart.className = "gezi-karti";

                var resim = document.createElement("img");
                resim.src = gezi.resim;
                resim.alt = gezi.baslik + " fotoğrafı";
                resim.className = "kart-resim";

                var icerik = document.createElement("div");
                icerik.className = "kart-icerik";

                var baslik = document.createElement("h2");
                baslik.textContent = gezi.baslik;

                var etiketSatiri = document.createElement("div");
                etiketSatiri.className = "etiket-satiri";

                var sehirEtiket = document.createElement("span");
                sehirEtiket.className = "etiket";
                sehirEtiket.textContent = gezi.sehir;

                var tarihEtiket = document.createElement("span");
                tarihEtiket.className = "tarih-etiket";
                tarihEtiket.textContent = tarihiFormatla(gezi.tarih);

                etiketSatiri.appendChild(sehirEtiket);
                etiketSatiri.appendChild(tarihEtiket);

                var aciklama = document.createElement("p");
                aciklama.className = "kart-aciklama";
                aciklama.textContent = gezi.notlar;

                var butonlar = document.createElement("div");
                butonlar.className = "kart-butonlar";

                var detayLink = document.createElement("a");
                detayLink.href = "gezi-detay.html?id=" + gezi.id;
                detayLink.className = "buton yesil-buton";
                detayLink.textContent = "Detay";

                var duzenleLink = document.createElement("a");
                duzenleLink.href = "gezi-düzenle.html?id=" + gezi.id;
                duzenleLink.className = "buton cerceveli-buton";
                duzenleLink.textContent = "Düzenle";

                var silButon = document.createElement("button");
                silButon.type = "button";
                silButon.className = "buton cerceveli-buton";
                silButon.textContent = "Sil";
                silButon.style.color = "#b91c1c";
                silButon.style.borderColor = "#b91c1c";
                silButon.style.cursor = "pointer";
                silButon.style.fontFamily = "inherit";
                silButon.setAttribute("data-id", gezi.id);
                silButon.addEventListener("click", function () {
                    geziSil(Number(this.getAttribute("data-id")));
                });

                butonlar.appendChild(detayLink);
                butonlar.appendChild(duzenleLink);
                butonlar.appendChild(silButon);

                icerik.appendChild(baslik);
                icerik.appendChild(etiketSatiri);
                icerik.appendChild(aciklama);
                icerik.appendChild(butonlar);

                kart.appendChild(resim);
                kart.appendChild(icerik);
                geziGrid.appendChild(kart);
            }

            if (bulunanSayi === 0) {
                var bosKutu = document.createElement("p");
                bosKutu.textContent = geziler.length === 0
                    ? "Henüz kayıtlı gezi yok. Yeni gezi eklemek için yukarıdaki butonu kullanabilirsiniz."
                    : "Seçilen şehre ait gezi bulunamadı.";
                bosKutu.style.gridColumn = "1 / -1";
                bosKutu.style.backgroundColor = "white";
                bosKutu.style.border = "1px solid #dddddd";
                bosKutu.style.borderRadius = "8px";
                bosKutu.style.padding = "25px";
                bosKutu.style.textAlign = "center";
                bosKutu.style.color = "#555555";
                geziGrid.appendChild(bosKutu);
            }
        }

        sehirFiltre.addEventListener("change", function () {
            kartlariGoster(sehirFiltre.value);
        });

        filtreSecenekleriniGuncelle();
        kartlariGoster("hepsi");
    }

    var geziBaslikInput = document.getElementById("gezi-baslik");

    if (geziBaslikInput !== null) {
        var ekleForm = geziBaslikInput.closest("form");
        var geziSehirInput = document.getElementById("gezi-sehir");
        var geziTarihInput = document.getElementById("gezi-tarih");
        var geziResimInput = document.getElementById("gezi-resim");
        var geziYerlerInput = document.getElementById("gezi-yerler");
        var geziNotlarInput = document.getElementById("gezi-notlar");

        ekleForm.noValidate = true;

        ekleForm.addEventListener("submit", function (event) {
            event.preventDefault();
            hatalariTemizle(ekleForm);

            var baslik = geziBaslikInput.value.trim();
            var sehir = geziSehirInput.value.trim();
            var tarih = geziTarihInput.value;
            var yerler = geziYerlerInput.value.trim();
            var notlar = geziNotlarInput.value.trim();
            var secilenDosya = geziResimInput && geziResimInput.files && geziResimInput.files.length > 0 ? geziResimInput.files[0] : null;
            var hataVar = false;

            if (baslik === "") {
                hataGoster(geziBaslikInput, "Gezi başlığı boş bırakılamaz.");
                hataVar = true;
            }
            if (sehir === "") {
                hataGoster(geziSehirInput, "Şehir alanı boş bırakılamaz.");
                hataVar = true;
            }
            if (!tarihGecerliMi(tarih)) {
                hataGoster(geziTarihInput, "Lütfen geçerli bir tarih seçin.");
                hataVar = true;
            }
            if (secilenDosya !== null) {
                if (secilenDosya.type.indexOf("image/") !== 0) {
                    hataGoster(geziResimInput, "Lütfen sadece fotoğraf dosyası seçin.");
                    hataVar = true;
                } else if (secilenDosya.size > 2 * 1024 * 1024) {
                    hataGoster(geziResimInput, "Fotoğraf boyutu en fazla 2 MB olabilir.");
                    hataVar = true;
                }
            }
            if (notlar.length < 10) {
                hataGoster(geziNotlarInput, "Gezi notu en az 10 karakter olmalıdır.");
                hataVar = true;
            }

            if (hataVar) {
                return;
            }

            function kaydiTamamla(resimVerisi) {
                var geziler = gezileriGetir();
                var yeniGezi = {
                    id: Date.now(),
                    baslik: baslik,
                    sehir: sehir,
                    tarih: tarih,
                    resim: resimVerisi,
                    yerler: yerler !== "" ? yerler : "Şehir merkezi ve çevresi",
                    notlar: notlar
                };

                geziler.push(yeniGezi);
                if (!gezileriKaydet(geziler)) {
                    hataGoster(geziResimInput, "Tarayıcı hafızası doldu. Daha küçük bir fotoğraf seçin veya eski bir geziyi silin.");
                    return;
                }

                ekleForm.reset();
                bildirimGoster(ekleForm, "Gezi başarıyla kaydedildi! Ana sayfaya yönlendiriliyorsunuz...", true);
                setTimeout(function () {
                    window.location.href = "index.html";
                }, 1000);
            }

            if (secilenDosya !== null) {
                var okuyucu = new FileReader();
                okuyucu.onload = function (olay) {
                    kaydiTamamla(olay.target.result);
                };
                okuyucu.onerror = function () {
                    hataGoster(geziResimInput, "Fotoğraf okunurken bir hata oluştu.");
                };
                okuyucu.readAsDataURL(secilenDosya);
            } else {
                kaydiTamamla("img/istanbul.jpg");
            }
        });
    }

    var duzenleBaslikInput = document.getElementById("duzenle-baslik");

    if (duzenleBaslikInput !== null) {
        var duzenleForm = duzenleBaslikInput.closest("form");
        var duzenleSehirInput = document.getElementById("duzenle-sehir");
        var duzenleTarihInput = document.getElementById("duzenle-tarih");
        var duzenleYerlerInput = document.getElementById("duzenle-yerler");
        var duzenleNotlarInput = document.getElementById("duzenle-notlar");

        duzenleForm.noValidate = true;

        var parametreler = new URLSearchParams(window.location.search);
        var arananId = Number(parametreler.get("id"));
        var mevcutGeziler = gezileriGetir();
        var seciliGezi = null;

        for (var p = 0; p < mevcutGeziler.length; p++) {
            if (Number(mevcutGeziler[p].id) === arananId) {
                seciliGezi = mevcutGeziler[p];
                break;
            }
        }

        if (seciliGezi === null && mevcutGeziler.length > 0) {
            seciliGezi = mevcutGeziler[0];
        }

        if (seciliGezi !== null) {
            duzenleBaslikInput.value = seciliGezi.baslik;
            duzenleSehirInput.value = seciliGezi.sehir;
            duzenleTarihInput.value = seciliGezi.tarih;
            duzenleYerlerInput.value = seciliGezi.yerler;
            duzenleNotlarInput.value = seciliGezi.notlar;
        } else {
            bildirimGoster(duzenleForm, "Düzenlenecek kayıtlı gezi bulunamadı.", false);
        }

        duzenleForm.addEventListener("submit", function (event) {
            event.preventDefault();
            hatalariTemizle(duzenleForm);

            if (seciliGezi === null) {
                bildirimGoster(duzenleForm, "Düzenlenecek kayıtlı gezi bulunamadı.", false);
                return;
            }

            var baslik = duzenleBaslikInput.value.trim();
            var sehir = duzenleSehirInput.value.trim();
            var tarih = duzenleTarihInput.value;
            var yerler = duzenleYerlerInput.value.trim();
            var notlar = duzenleNotlarInput.value.trim();
            var hataVar = false;

            if (baslik === "") {
                hataGoster(duzenleBaslikInput, "Gezi başlığı boş bırakılamaz.");
                hataVar = true;
            }
            if (sehir === "") {
                hataGoster(duzenleSehirInput, "Şehir alanı boş bırakılamaz.");
                hataVar = true;
            }
            if (!tarihGecerliMi(tarih)) {
                hataGoster(duzenleTarihInput, "Lütfen geçerli bir tarih seçin.");
                hataVar = true;
            }
            if (notlar.length < 10) {
                hataGoster(duzenleNotlarInput, "Gezi notu en az 10 karakter olmalıdır.");
                hataVar = true;
            }

            if (hataVar) {
                return;
            }

            var geziler = gezileriGetir();
            for (var q = 0; q < geziler.length; q++) {
                if (Number(geziler[q].id) === Number(seciliGezi.id)) {
                    geziler[q].baslik = baslik;
                    geziler[q].sehir = sehir;
                    geziler[q].tarih = tarih;
                    geziler[q].yerler = yerler !== "" ? yerler : "Şehir merkezi ve çevresi";
                    geziler[q].notlar = notlar;
                    break;
                }
            }

            if (!gezileriKaydet(geziler)) {
                bildirimGoster(duzenleForm, "Tarayıcı hafızası doldu. Değişiklikler kaydedilemedi.", false);
                return;
            }

            bildirimGoster(duzenleForm, "Gezi bilgileri güncellendi! Ana sayfaya yönlendiriliyorsunuz...", true);
            setTimeout(function () {
                window.location.href = "index.html";
            }, 1000);
        });
    }

    var detayKutu = document.querySelector(".detay-kutu");

    if (detayKutu !== null) {
        var detayId = Number(new URLSearchParams(window.location.search).get("id"));
        var tumGeziler = gezileriGetir();
        var gosterilecekGezi = null;

        for (var r = 0; r < tumGeziler.length; r++) {
            if (Number(tumGeziler[r].id) === detayId) {
                gosterilecekGezi = tumGeziler[r];
                break;
            }
        }

        if (gosterilecekGezi === null && tumGeziler.length > 0) {
            gosterilecekGezi = tumGeziler[0];
        }

        var detayBaslik = detayKutu.querySelector(".ortali-baslik");
        var detaySehir = detayKutu.querySelector(".etiket");
        var detayTarih = detayKutu.querySelector(".tarih-bilgisi");
        var detayResim = detayKutu.querySelector(".detay-resim");
        var detayListe = detayKutu.querySelector(".gezilecek-liste");
        var detayBolumler = detayKutu.querySelectorAll(".detay-bolum");

        if (gosterilecekGezi !== null) {
            detayBaslik.textContent = gosterilecekGezi.baslik;
            detaySehir.textContent = gosterilecekGezi.sehir;
            detayTarih.textContent = tarihiFormatla(gosterilecekGezi.tarih);
            detayResim.src = gosterilecekGezi.resim;
            detayResim.alt = gosterilecekGezi.baslik + " fotoğrafı";
            detayResim.style.display = "block";

            detayListe.innerHTML = "";
            var yerDizisi = gosterilecekGezi.yerler.split(",");
            var yerEklendi = false;

            for (var t = 0; t < yerDizisi.length; t++) {
                var yerAdi = yerDizisi[t].trim();
                if (yerAdi !== "") {
                    var li = document.createElement("li");
                    li.textContent = yerAdi;
                    detayListe.appendChild(li);
                    yerEklendi = true;
                }
            }

            if (!yerEklendi) {
                var bosLi = document.createElement("li");
                bosLi.textContent = "Belirtilmedi";
                detayListe.appendChild(bosLi);
            }

            if (detayBolumler.length >= 2) {
                detayBolumler[1].querySelector("p").textContent = gosterilecekGezi.notlar;
            }
        } else {
            detayBaslik.textContent = "Kayıtlı gezi bulunamadı";
            detaySehir.textContent = "";
            detayTarih.textContent = "";
            detayResim.style.display = "none";
            detayListe.innerHTML = "";
            if (detayBolumler.length >= 2) {
                detayBolumler[1].querySelector("p").textContent = "Ana sayfaya dönüp yeni bir gezi ekleyebilirsiniz.";
            }
        }
    }

    var iletisimAdInput = document.getElementById("iletisim-ad");

    if (iletisimAdInput !== null) {
        var iletisimForm = iletisimAdInput.closest("form");
        var iletisimEpostaInput = document.getElementById("iletisim-eposta");
        var iletisimMesajInput = document.getElementById("iletisim-mesaj");

        iletisimForm.noValidate = true;

        iletisimForm.addEventListener("submit", function (event) {
            event.preventDefault();
            hatalariTemizle(iletisimForm);

            var ad = iletisimAdInput.value.trim();
            var eposta = iletisimEpostaInput.value.trim();
            var mesaj = iletisimMesajInput.value.trim();
            var hataVar = false;

            if (ad === "") {
                hataGoster(iletisimAdInput, "Ad soyad alanı boş bırakılamaz.");
                hataVar = true;
            }
            if (!epostaGecerliMi(eposta)) {
                hataGoster(iletisimEpostaInput, "Geçerli bir e-posta adresi girin.");
                hataVar = true;
            }
            if (mesaj === "") {
                hataGoster(iletisimMesajInput, "Mesaj alanı boş bırakılamaz.");
                hataVar = true;
            }

            if (!hataVar) {
                iletisimForm.reset();
                bildirimGoster(iletisimForm, "Mesajınız alındı, teşekkürler!", true);
            }
        });
    }
});