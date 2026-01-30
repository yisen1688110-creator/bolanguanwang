import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CompanyIntroSection from "./components/CompanyIntroSection";
import ImageTextSection from "./components/ImageTextSection";
import TeacherSection from "./components/TeacherSection";
import VideoSection from "./components/VideoSection";
import Footer from "./components/Footer";
import SplashMeteor from "./components/SplashMeteor";

import { placeholderGQ, placeholderGPW } from "./assets/placeholder";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [gqImg, setGqImg] = useState(placeholderGQ);
  const [gpwImg, setGpwImg] = useState(placeholderGPW);
  const [videoMp4, setVideoMp4] = useState("");
  const [teacherPhoto, setTeacherPhoto] = useState("");

  const closeSplash = () => setShowSplash(false);

  useEffect(() => {
    fetch("/videos/professor.mp4", { method: "HEAD" })
      .then((res) => {
        if (res.ok) {
          setVideoMp4("/videos/professor.mp4");
        } else {
          const storedVideo = localStorage.getItem("rybinski-video");
          if (storedVideo) setVideoMp4(storedVideo);
        }
      })
      .catch(() => {
        const storedVideo = localStorage.getItem("rybinski-video");
        if (storedVideo) setVideoMp4(storedVideo);
      });

    const storedGq = localStorage.getItem("gq-image");
    const storedGpw = localStorage.getItem("gpw-image");
    const storedTeacher = localStorage.getItem("teacher-photo");

    if (storedGq) setGqImg(storedGq);
    if (storedGpw) setGpwImg(storedGpw);
    if (storedTeacher) setTeacherPhoto(storedTeacher);
  }, []);

  return (
    <div className="min-h-screen">
      {showSplash && <SplashMeteor onDone={closeSplash} durationMs={2800} />}

      <div className={showSplash ? "opacity-0" : "opacity-100"} style={{ transition: "opacity 700ms ease" }}>
        <Navbar />
        <main>
          <Hero />

          {/* Sekcja o firmie */}
          <CompanyIntroSection
            id="company"
            title="O firmie GQ Investment"
            paragraphs={[
              "GQ Investment rozwija swoje kompetencje w zakresie zarządzania aktywami i usług inwestycyjnych z perspektywy międzynarodowej, przestrzegając rygorystycznych standardów zgodności z przepisami i bezpieczeństwa informacji. W kontekście silnie powiązanych globalnych rynków kapitałowych i zaostrzających się regulacji, firma nieustannie doskonali swoje wewnętrzne procedury, systemy kontroli ryzyka oraz mechanizmy separacji informacji, aby wspierać synergię międzyrynkową i stabilną realizację działań.",
              "Z perspektywy długoterminowego rozwoju, GQ Investment realizuje strategię ekspansji na międzynarodowe rynki kapitałowe. Wszelkie operacje kapitałowe i planowanie odbywają się zgodnie z wymogami regulacyjnymi i oficjalnymi ujawnieniami. Zespół profesorski zdecydował się na współpracę z GQ Asset Management ze względu na ich długoterminową wizję strategiczną, dyscyplinę wykonawczą i system kontroli ryzyka, a nie krótkoterminowe zachowania rynkowe.",
              "W zakresie zgodności z przepisami, firma prowadzi działalność zgodnie z ramami regulacyjnymi odpowiednich jurysdykcji, przestrzegając zasad przeciwdziałania praniu pieniędzy, kontroli ryzyka i ostrożnego ujawniania informacji. Kwestie komunikacji z regulatorami i ujawniania informacji podlegają ścisłemu zarządzaniu uprawnieniami i granicom informacyjnym, aby zapewnić ciągłość działania instytucji i stabilne uwalnianie długoterminowej wartości."
            ]}
            highlights={[
              { k: "Zarządzanie i zgodność", v: "Zgodność z obowiązującymi przepisami i oficjalnymi ujawnieniami, wzmocnione ostrożne ujawnianie i zarządzanie uprawnieniami" },
              { k: "Kontrola ryzyka", v: "Wielopoziomowa kontrola ryzyka i mechanizmy separacji informacji zapewniające stabilną realizację synergii międzyrynkowej" },
              { k: "Planowanie długoterminowe", v: "Ekspansja na międzynarodowe rynki kapitałowe i budowanie kompetencji, z naciskiem na długoterminową efektywność i dyscyplinę" }
            ]}
          />

          {/* Sekcja wideo */}
          {videoMp4 && (
            <VideoSection
              id="video"
              kicker="Krzysztof Rybiński · Opinie i badania"
              title="Pogłębiona analiza profesora: Rynki finansowe i day trading"
              videoSrc={videoMp4}
            />
          )}

          {!videoMp4 && (
            <section id="video" className="py-14 sm:py-18">
              <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-8 text-center">
                  <div className="text-4xl mb-4">🎬</div>
                  <h2 className="text-2xl font-semibold mb-2">Wideo z opinią profesora</h2>
                  <p className="text-zinc-400 mb-4">
                    Przejdź do panelu administracyjnego, aby przesłać wideo
                  </p>
                  <a
                    href="/admin"
                    className="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-400"
                  >
                    Przejdź do panelu
                  </a>
                </div>
              </div>
            </section>
          )}

          {/* Sekcja GQ */}
          <ImageTextSection
            id="gq"
            kicker="GQ · Rozwój międzynarodowy"
            title="Ścieżka synergii międzyrynkowej oparta na stabilnym rozwoju i zarządzaniu zgodnością"
            imageSrc={gqImg}
            imageAlt="GQ"
            paragraphs={[
              "W kontekście silnie powiązanych globalnych rynków kapitałowych i zaostrzających się regulacji, GQ Investment konsekwentnie realizuje swoją ścieżkę rozwoju z perspektywy międzynarodowej, koncentrując się na systematycznym budowaniu zdolności zarządzania aktywami, systemów kontroli ryzyka oraz mechanizmów synergii międzyrynkowej. Na poziomie strategicznym firma konsekwentnie kieruje się zasadą stabilnego rozwoju, stawiając zgodność z przepisami i bezpieczeństwo informacji w centrum uwagi, aby sprostać wymogom regulacyjnym różnych jurysdykcji wobec instytucji finansowych.",
              "Z perspektywy współpracy międzynarodowej, GQ Investment traktuje współpracę transgraniczną jako istotny element długoterminowego rozwoju, stopniowo doskonaląc globalną zdolność alokacji aktywów poprzez budowanie relacji wymiany i współpracy z profesjonalnymi instytucjami na różnych rynkach. Tego typu współpraca nie jest zorientowana na pojedyncze projekty, lecz na długoterminową synergię instytucji, procesów i metodologii, podkreślając wzajemne uzupełnianie zasobów i dzielenie się doświadczeniami przy poszanowaniu lokalnych reguł rynkowych.",
              "Na poziomie operacyjnym firma zapewnia stabilność operacji kapitałowych, przepływu informacji i realizacji strategii w ramach współpracy międzyrynkowej poprzez wielopoziomowe struktury kontroli ryzyka i wewnętrzne mechanizmy zarządzania. Wszystkie współprace opierają się na jasnym podziale obowiązków, rygorystycznej kontroli zgodności i zasadach ostrożnego ujawniania informacji, aby chronić długoterminowe interesy wszystkich stron i ciągłość operacji.",
              "W tym kontekście wymiana i współpraca GQ Investment w ramach Giełdy Papierów Wartościowych w Warszawie odzwierciedla wspólne uznanie dla standardów rynkowych, przejrzystych mechanizmów i długoterminowej filozofii wartości. Tego typu współpraca, oparta na zrozumieniu instytucjonalnym i profesjonalnym dialogu, stanowi fundament przyszłego synergicznego rozwoju w szerszym międzynarodowym systemie finansowym."
            ]}
          />

          {/* Sekcja GPW */}
          <ImageTextSection
            id="gpw"
            kicker="GPW · Współpraca i synergia"
            title="Kanał day tradingowy rozwijany zgodnie z dyscypliną, procesami i spójną kontrolą ryzyka"
            imageSrc={gpwImg}
            imageAlt="GPW"
            reverse
            paragraphs={[
              "Nie zatrzymuj się, ponieważ prawdziwe inwestowanie nigdy nie polega na czekaniu na emocje, lecz na wykorzystywaniu struktury i możliwości. Niniejsza współpraca z GQ Investment opiera się na dojrzałej filozofii zarządzania aktywami i międzynarodowej perspektywie, mając na celu zapewnienie uczestnikom bardziej zdyscyplinowanej i zrównoważonej ścieżki inwestycyjnej. W złożonym i zmiennym środowisku rynkowym tylko ciągłe uczenie się i dostosowywanie do trendów może budować długoterminową przewagę.",
              "W kontekście współpracy, GQ Investment opiera się na zasobach dojrzałego systemu finansowego, tworząc stosunkowo kompletne ramy w zakresie zarządzania aktywami i realizacji inwestycji. Niniejsza współpraca opiera się na synergii instytucjonalnej i wspólnym budowaniu modelu, podkreślając integrację profesjonalnych kompetencji w ramach zgodności z przepisami, a nie pojedyncze rynki czy krótkoterminowe działania. Poprzez projektowanie mechanizmów współpracy dążymy do poprawy ogólnej efektywności realizacji przy jednoczesnym zapewnieniu stabilnych operacji.",
              "W tej fazie szczególnie otwieramy kanały związane z day tradingiem, rozwijane w sposób oparty na współpracy i synergii. Ten model nie jest prostym rozszerzeniem uprawnień handlowych, lecz działa w ramach ujednoliconej kontroli ryzyka, rytmu i standardów wykonania, podkreślając dyscyplinę, procesy i współpracę zespołową. Wszyscy uczestnicy muszą przestrzegać ustalonych zasad, aby zapewnić kontrolowalność zachowań handlowych i stabilność systemu.",
              "Z szerszej perspektywy, niniejsza współpraca nie jest odosobnionym wydarzeniem, lecz częścią ogólnego układu strategicznego. Poprzez ciągłą optymalizację mechanizmów, wzmacnianie zarządzania ryzykiem i separację informacji, stopniowo uwalniamy wartość współpracy. Inwestowanie to długoterminowa praktyka, i tylko dzięki standaryzacji, profesjonalizmowi i cierpliwości można naprawdę iść dalej i stabilniej."
            ]}
          />

          {/* Sekcja o mentorze */}
          <TeacherSection
            id="teacher"
            name="Krzysztof Rybiński"
            role="Doradca ds. badań i zarządzania ryzykiem · Ekspert ds. makroekonomii i polityki finansowej"
            tags={[
              "Ramy zgodności",
              "Zarządzanie ryzykiem",
              "Dyscyplina wykonawcza",
              "Granice informacyjne",
              "Efektywność długoterminowa"
            ]}
            quote={`Profesor Krzysztof Rybiński zdecydował się na współpracę z GQ Investment, aby zapewnić bardziej adaptacyjne podejście do handlu i metodologię dla środowiska rynkowego 2026 roku. Obecnie globalne rynki akcji działają w warunkach wysokiej zmienności i wielorakich niepewności, przy czym rynki amerykańskie, europejskie i wschodzące są jednocześnie pod wpływem polityki makroekonomicznej, oczekiwań stóp procentowych i czynników geopolitycznych, co stanowi wyzwanie dla tradycyjnego rytmu i krzywej zwrotu średnio- i długoterminowych alokacji. W tym kontekście rynek potrzebuje nowych ram strategicznych podkreślających efektywność, dyscyplinę i kontrolę ryzyka.

Patrząc na bieżące wyniki rynkowe, od 2025 roku dzienna zmienność głównych globalnych indeksów znacznie wzrosła, ale ciągłość trendów relatywnie osłabła. To środowisko "wysokiej zmienności, niskiej pewności" sprawia, że model day tradingu oparty na zarządzaniu rytmem i efektywności obrotu kapitałem ponownie zyskuje na znaczeniu. W porównaniu z prostym obstawianiem kierunku, day trading bardziej podkreśla identyfikację struktur, ocenę płynności i ścisłą realizację, pomagając zmniejszyć ryzyko overnight na zmiennych rynkach i poprawić efektywność wykorzystania kapitału. To właśnie kluczowy kierunek, który profesor chce wprowadzić i systematycznie uporządkować.

Dlatego stopniowe wprowadzanie koncepcji day tradingu na polski rynek akcji nie jest krótkoterminową próbą, lecz perspektywicznym układem opartym na zmianach struktury rynku. Poprzez połączenie cech instytucjonalnych polskiego rynku, warunków płynności i środowiska regulacyjnego, budujemy model handlowy bardziej dostosowany do lokalnych warunków, pomagając inwestorom w złożonych cyklach budować jasną logikę operacyjną i świadomość kontroli ryzyka. Rok 2026 jest postrzegany jako ważny punkt wyjścia do rekalibracji strategii i podniesienia poziomu poznawczego, i to właśnie stanowi długoterminowy zamysł i rzeczywiste znaczenie tej współpracy.`}
            photo={teacherPhoto}
          />
        </main>

        <Footer />
      </div>
    </div>
  );
}
