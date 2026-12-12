# 📄 ScanDocs

**Dokumente scannen mit dem Handy, direkt im Browser.** Keine App aus dem App Store, kein Konto, keine Werbung.

👉 **Ausprobieren:** https://cp-projects-lab.github.io/ScanDocs/

<p>
  <img src="screenshot-1.png" width="220" alt="Startseite">
  <img src="screenshot-2.png" width="220" alt="Ecken ziehen mit Lupe">
  <img src="screenshot-3.png" width="220" alt="Fertige Scans">
</p>

## So geht's

1. **Foto machen:** Auf „Seite scannen“ tippen.
2. **Ecken prüfen:** Das Blatt wird automatisch erkannt. Bei Bedarf die blauen Punkte verschieben (mit Lupe).
3. **Fertig:** Als PDF speichern oder direkt teilen, z. B. per Mail oder WhatsApp.

Tipp: Auf dem iPhone in Safari öffnen → Teilen → **Zum Home-Bildschirm**. Dann läuft ScanDocs wie eine echte App.

## Funktionen

- Automatische Blatterkennung, auch auf hellem Untergrund
- Ecken von Hand korrigieren, mit Lupe
- Drei Modi: **Graustufen** (Text), **Farbe**, **Original**
- Mehrere Seiten in einem PDF; Seiten verschieben, drehen, löschen
- **Texterkennung (OCR):** Das PDF ist durchsuchbar, Text lässt sich kopieren
- Eigener Dateiname oder automatisch `Scan_1_Datum.pdf`
- **Offline nutzbar** nach dem ersten Öffnen
- **Privat:** Alle Fotos werden nur auf dem eigenen Gerät verarbeitet, nichts wird hochgeladen

## Technik

| Baustein | Wofür |
|---|---|
| HTML, CSS, JavaScript | Die App selbst (eine einzige Datei: `index.html`) |
| [OpenCV.js](https://github.com/TechStark/opencv-js) | Blatt finden, gerade ziehen, Licht ausgleichen |
| [Tesseract.js](https://github.com/naptha/tesseract.js) | Texterkennung (Deutsch) |
| [jsPDF](https://github.com/parallax/jsPDF) | PDF erstellen |
| Service Worker (`sw.js`) | Offline-Modus |
| GitHub Pages | Kostenloses Hosting |

Die Idee für die Blatterkennung (Kanten finden → Viereck suchen → Perspektive entzerren) stammt aus einem [Tutorial von PyImageSearch](https://pyimagesearch.com/2014/09/01/build-kick-ass-mobile-document-scanner-just-5-minutes/). Der Code ist neu geschrieben und für den Browser umgesetzt.

---

Entwickelt von **C.P.** · Lernprojekt 2026
