# Michelle Hair Salon — PRD

## Original Problem Statement
Premium, luksusowa strona dla Michelle Hair Salon (Legnica). Cel konwersji: rezerwacja wizyty. Stylistka: Alesia Wydra. Adres: Złotoryjska 134/2, 59-220 Legnica. Tel: 518 829 911 / 793 392 944. Email: michellehairsalon@gmail.com.

## Stack
- Frontend: React 19 + react-i18next + framer-motion + Tailwind + shadcn/ui
- Backend: FastAPI + MongoDB (bookings collection) + Resend (email)

## User Personas
- Kobiety z Legnicy szukające zaufanej stylistki
- Klientki ceniące eksperckie porady i indywidualne podejście
- Powracające klientki / nowe klientki przez polecenie

## Core Requirements
- Hero z wideo, CTA: umów wizytę
- Wielojęzyczność PL/EN/DE/UA z localStorage persistence
- Formularz rezerwacji → MongoDB + Resend email (gdy klucz API)
- Galeria z filtrami (foto + wideo)
- Sekcje: Why, Expert, Services, Gallery, Reviews, CTA, Contact
- Floating buttons: call, WhatsApp, book (mobile)
- Sticky navbar, mobile menu
- Google Maps embed
- Social: Instagram, Facebook, WhatsApp
- 6 prawdziwych recenzji (przetłumaczone na 4 języki)

## Implementation Status (2025-12)
- [x] Backend: POST/GET /api/bookings, Resend integration (mocked bez klucza)
- [x] Frontend: wszystkie sekcje gotowe, multi-language, animacje
- [x] Assets: integracja własnych zdjęć i 4 wideo
- [x] Mobile responsive + accessibility

## Backlog / Next
- P1: Klucz API Resend od użytkownika → aktywuje wysyłkę email
- P1: Weryfikacja własnej domeny w Resend (np. michellehairsalon.pl)
- P2: Admin panel do przeglądania rezerwacji (obecnie tylko API)
- P2: SEO meta tags / sitemap / favicon dedykowany
- P2: Calendar widget z dostępnymi slotami

## Mocked / Not Yet Functional
- **MOCKED EMAIL**: Brak klucza RESEND_API_KEY w .env. Rezerwacja zapisuje się w MongoDB, ale email NIE jest wysyłany do momentu dodania klucza.

## Test Credentials
N/A (no auth)

## Endpoints
- POST /api/bookings — create booking (sends email if Resend key set)
- GET /api/bookings — list all bookings
- GET /api/health — check email config status
