# Domain Glossary: Fintech, Banking & Digital Payments

In Indonesian banking, wealth management, lending, and digital payment applications (such as *BCA mobile*, *Livin' by Mandiri*, *blu by BCA Digital*, *Bank Jago*, *GoPay*, *OVO*, *DANA*, *Bibit*, and *Bareksa*), literal machine translation erodes institutional trust and distorts financial meaning. Automated engines routinely produce damaging calques because core English financial terms collide with everyday physical, educational, or psychological words (*Account balance* $\rightarrow$ `Keseimbangan akun`, *Interest rate* $\rightarrow$ `Tingkat minat`, *Loan principal* $\rightarrow$ `Kepala sekolah pinjaman`, *Payment settlement* $\rightarrow$ `Pemukiman pembayaran`, *Maturity date* $\rightarrow$ `Tanggal kedewasaan`, *Dividend yield* $\rightarrow$ `Hasil panen dividen`).

Indonesian financial interfaces must also align with statutory terminology established by **Bank Indonesia (BI)**, **Otoritas Jasa Keuangan (OJK)**, **Lembaga Penjamin Simpanan (LPS)**, **PPATK**, and **UU No. 4 Tahun 2023 (UU P2SK)**, alongside the orthographic standards of **KBBI VI** and **EYD Edisi V**.

Use this reference module whenever translating, localizing, or editing mobile banking UI, payment gateways, e-wallets, lending/BNPL flows, investment dashboards, accounting ledgers, or OJK/BI compliance disclosures.

---

## 1. Domain Overview & Register/Pronoun Lock

### A. Register Selection Across 5 Formality Levels

1. **Beku (Frozen, Statutory & Formulaic)**:
   - *Surfaces*: Credit and financing agreements (*Perjanjian Kredit*, *Akad Pembiayaan*), debit authorization letters (*Surat Kuasa Debit*), mandatory OJK/BI/LPS regulatory footers, and statutory consumer disclosures.
   - *Tone*: Unchanging, formulaic, and institutionally precise. Preserve approved or prescribed Indonesian regulatory wording unchanged. Approval of English source text does not block translating it into Indonesian (newly translated Indonesian copy must receive approval before being treated as protected wording).
2. **Resmi (Formal)**:
   - *Surfaces*: Account statements (*Mutasi rekening / Rekening koran*), transaction dispute and chargeback notices, SLIK credit reports, tax/e-meterai receipts, fraud alerts, and formal customer care correspondence.
   - *Tone*: Objective, unambiguous, calm, and verifiable.
3. **Konsultatif (Consultative, Clear & Trustworthy)**:
   - *Surfaces*: Modern digital banking apps, wealth/investment platforms, payment checkouts, merchant settlement dashboards, and financial literacy articles.
   - *Tone*: Approachable, clear, and transparent while preserving financial accuracy.
4. **Santai (Casual, Conditional Override Only)**:
   - *Surfaces*: Permitted **only** when a youth-targeted consumer e-wallet or personal-budgeting product explicitly configures casual register (`--register casual --pronoun kamu`) for marketing banners, loyalty rewards, or everyday onboarding nudges.
   - *Hard Boundary*: Never use casual particles or contractions (`nggak`, `udah`, `dong`) on security flows (PIN, OTP, biometric verification), failed transfers, blocked accounts, debt collection, or regulatory disclosures, even if the product uses `kamu / -mu` elsewhere.
5. **Akrab (Intimate, BANNED)**:
   - Intimate street slang (`gue/lo`, regional slang) must never appear in banking, payment, investment, or lending user interfaces. Money handling requires baseline institutional credibility across all surfaces.

### B. Pronoun Policy: Default Formal `Anda` (With Controlled Consumer Override)

- **Default Banking & Investment Lock (`Anda`)**: Strictly lock to **`Anda`** (always capitalized) across retail banking, corporate/SME banking, lending, wealth management, insurance, and all security-sensitive screens.
- **Explicit Consumer E-Wallet Override (`kamu / -mu`)**: Youth-oriented e-wallets or consumer finance apps may explicitly override to **`kamu / -mu`** per Project Voice Precedence (`SKILL.md` §2.A.3). Apply one pronoun choice consistently across the entire product (never mix *Anda* and *kamu* across screens); use implicit pronoun-free wording on security screens where needed.
- **Drop the Pronoun (Implicit UI Controls)**: Omit the pronoun on interactive buttons, input hints, and direct action prompts (*"Masukkan PIN"*, *"Pilih rekening tujuan"*, *"Konfirmasi transfer"*, not *"Silakan masukkan PIN Anda"*).
- **No Personal Pronouns for Inanimate Entities**: Never translate English *it / they / them* as `ia`, `dia`, or `mereka` for accounts, cards, funds, transfers, or bills. Repeat the noun (*"Dana tersebut"*, *"Transaksi ini"*) or use passive voice (*"Saldo telah diperbarui"*).

---

## 2. Calque Traps, Polysemy & Financial Disambiguation Table

The following table resolves high-frequency machine calques, false cognates, and polysemous terms in financial and payment localization. (Note: entries annotated with `[Enforced by audit-id.js]` have automated detection rules in `scripts/audit-id.js` verified by CI unit tests, while remaining entries provide editorial guidance for translators and reviewers.) Every entry prevents a real localization error:

| English Source | Literal Calque Trap (AVOID) | Natural Indonesian / Financial Standard | Context & Usage Notes |
| --- | --- | --- | --- |
| **Balance / Account balance** `[Enforced by audit-id.js]` | `Keseimbangan / Keseimbangan akun` | **Saldo / Saldo rekening** | Financial balance vs. physical equilibrium; auditor enforces on financial-qualified balance keys/sources (`Account balance`, `Available balance`, `Wallet balance`) to avoid false positives on posture or white balance |
| **Available balance vs. Current balance** | `Keseimbangan tersedia / saat ini` | **Saldo efektif (tersedia) vs. Saldo tercatat (pembukuan)** | *Saldo efektif* is funds immediately withdrawable; *saldo tercatat* includes pending/held funds |
| **Interest / Interest rate** `[Enforced by audit-id.js]` | `Minat / Tingkat minat` | **Bunga / Suku bunga** | Financial yield/borrowing cost vs. psychological curiosity; auditor enforces on financial-qualified interest keys/sources (`Interest rate`, `Loan interest`, `Compound interest`) |
| **Principal** *(loan / investment)* `[Enforced by audit-id.js]` | `Kepala sekolah / Prinsipal` | **Pokok (pinjaman / investasi)** | Base loan or invested capital before interest; auditor enforces on financial-qualified principal keys/sources (`Loan principal`, `Principal amount`) |
| **Settlement** *(payment / clearing)* `[Enforced by audit-id.js]` | `Pemukiman / Penyelesaian sengketa` | **Penyelesaian transaksi (Settlement) / Dana masuk** | Merchant payout and interbank clearing; auditor enforces on payment/merchant/transaction settlement keys/sources |
| **Clearing** *(banking)* | `Pembersihan` | **Kliring** | Interbank check/transfer clearing (e.g., SKNBI) |
| **Maturity / Maturity date** *(deposit / bond)* `[Enforced by audit-id.js]` | `Kedewasaan / Tanggal kedewasaan` | **Jatuh tempo / Tanggal jatuh tempo** | End of deposit, bond, or loan term; auditor enforces on financial maturity keys/sources (`Maturity date`, `Deposit maturity`, `Bond maturity`) |
| **Yield** *(investment)* `[Enforced by audit-id.js]` | `Menyerah / Hasil panen` | **Imbal hasil (Yield)** | Mutual fund (*Reksa Dana*), bond, or SBN return; auditor enforces on financial yield keys/sources (`Dividend yield`, `Bond yield`, `Yield to maturity`) |
| **Disbursement / Disburse** *(loan)* | `Pengeluaran` | **Pencairan dana / Cairkan** | Transferring approved loan funds to the borrower (*Dana cair*) |
| **Bank run** `[Enforced by audit-id.js]` | `Lari bank` | **Penarikan dana massal (*rush money*)** | Systemic mass withdrawal from a bank |
| **Payroll run** `[Enforced by audit-id.js]` | `Lari gaji` | **Proses penggajian** | Scheduled salary disbursement batch |
| **Chargeback** `[Enforced by audit-id.js]` | `Biaya kembali` | **Sanggahan transaksi (*chargeback*)** | Cardholder dispute reversing a card transaction |
| **Top up** `[Enforced by audit-id.js]` | `Isi atas` | **Top up / Isi saldo** | Adding funds to an e-wallet or prepaid account |
| **Cashback** `[Enforced by audit-id.js]` | `Uang kembali` | **Cashback** | Promotional rebate; *uang kembali* means physical cash change (*kembalian*) |
| **Statement / Bank statement** | `Pernyataan bank` | **Mutasi rekening / Rekening koran** | Use **Mutasi rekening** for in-app recent transactions and **Rekening koran** for formal monthly PDF statements |
| **Checking / Current account** | `Rekening pengecekan` | **Rekening giro** | Business or demand-deposit account supporting checks and *bilyet giro* |
| **Time deposit / Term deposit** | `Setoran waktu` | **Deposito berjangka** | Fixed-term deposit with penalty on early withdrawal |
| **Dormant account** | `Rekening tidur` | **Rekening pasif / Rekening dorman** | Account inactive past bank threshold |
| **Overdraft** | `Draf berlebih` | **Cerukan / Fasilitas cerukan** | Short-term credit when withdrawals exceed account balance |
| **Standing instruction** | `Instruksi berdiri` | **Instruksi tetap / Transfer berkala** | Automated recurring payment order |
| **Funds on hold / Hold amount** | `Dana tahanan / Pegangan dana` | **Dana ditahan / Dana diblokir sementara** | Pending card authorization or pledged collateral funds |
| **Liquid / Liquidity** | `Cair (benda cair)` | **Likuid / Likuiditas** *(or *mudah dicairkan* in retail UX)* | Ability to convert an asset into cash quickly |
| **Escrow / Escrow account** | `Akun jaminan pihak ketiga` | **Rekening penampung / Rekening bersama (*escrow*)** | Neutral holding account until transaction conditions are met |
| **Remittance** | `Pengiriman ulang` | **Remitansi / Transfer lintas negara** | Cross-border money transfer |
| **Installment** | `Pemasangan` | **Cicilan / Angsuran** | Use **Cicilan** in consumer BNPL/card UX and **Angsuran** in formal bank/KPR schedules |
| **Tenor / Loan term** | `Istilah pinjaman` | **Tenor / Jangka waktu pinjaman** | Repayment duration in months or years |
| **Collateral** | `Sampingan / Jaminan sampingan` | **Agunan / Jaminan** | Pledged asset backing a credit facility (e.g., *Kredit Tanpa Agunan / KTA*) |
| **Default** *(loan / bond)* | `Bawaan / Standar` | **Gagal bayar / Wanprestasi** | Failure to meet scheduled debt obligations |
| **Grace period** | `Periode rahmat` | **Masa tenggang** | **Loans / installments**: defers repayment of principal and/or installments while interest may still accrue (refer readers to loan terms for applicable interest and fees). **Credit cards**: interest-free window on eligible purchases before interest or late fees accrue, subject to issuer payment conditions (cash advances may accrue interest without this window) |
| **Underwriting** | `Menulis di bawah` | **Penilaian risiko kredit / *Underwriting*** | Credit/insurance risk evaluation before approval |
| **Write-off** | `Menulis mati / Hapus tulis` | **Hapus buku** *(accounting write-off)* | Removes uncollectible receivables from the balance sheet while collection rights may remain intact; reserve **Hapus tagih** strictly for cancellation/extinguishment of the lender's collection claim |
| **Prepayment / Early repayment** | `Pembayaran terlalu dini` | **Pelunasan dipercepat** | Settling a loan ahead of schedule |
| **Debt / Accounts payable** `[Enforced by audit-id.js]` | `Hutang / Hutang usaha` | **Utang / Utang usaha** | Enforces KBBI VI standard **utang** (never `hutang`); pair with **Piutang / Piutang usaha** for *Accounts receivable* |
| **Mutual fund** | `Dana bersama` | **Reksa dana** | Pooled investment vehicle regulated by OJK |
| **Net Asset Value (NAV)** | `Nilai aset bersih jaring` | **Nilai Aktiva Bersih (NAB)** | Mutual fund unit valuation (*NAB per Unit Penyertaan / NAB/UP*) |
| **Equity / Equities** | `Keadilan / Kesetaraan` | **Ekuitas / Saham** | Ownership stake on balance sheet (*Ekuitas*) or stock asset class (*Saham*) |
| **Fixed income** | `Pendapatan tetap (gaji)` | **Pendapatan tetap (obligasi / SBN)** | Debt-instrument asset class, not personal salary |
| **Blue-chip stocks** | `Saham keping biru` | **Saham unggulan / Saham *blue chip*** | Large-cap, established listed companies (e.g., IDX30 / LQ45) |
| **Custodian bank** | `Bank penjaga kebersihan` | **Bank kustodian** | Bank safeguarding investment assets and securities |
| **Broker / Securities firm** | `Makelar` | **Perusahaan efek / Sekuritas / Pialang** | Licensed capital-market intermediary; *makelar* carries informal/negative connotations |
| **Know Your Customer (KYC / e-KYC)** | `Kenali pelanggan Anda` | **Verifikasi identitas nasabah (KYC / e-KYC)** | Mandatory regulatory identity verification (*Prinsip Mengenal Nasabah*) |
| **Anti-Money Laundering (AML)** | `Anti mencuci uang` | **Anti Pencucian Uang dan Pencegahan Pendanaan Terorisme (APU-PPT)** | Official PPATK/OJK/BI compliance framework |
| **Consumer protection** | `Perlindungan konsumen` *(non-statutory)* | **Pelindungan konsumen** | Statutory spelling used in UU P2SK No. 4/2023 and POJK No. 22/2023 |
| **Contactless** *(card/NFC)* | `Tanpa kontak fisik` | **Nirsentuh (*contactless*)** | Tap-to-pay card or NFC payment capability |
| **Cashless** | `Tanpa kas / Non tunai` | **Nontunai** | Attached bound form `non-` per EYD V |
| **Interbank** | `Antar bank / Antar-bank` | **Antarbank** | Attached bound form `antar-` per EYD V (*transfer antarbank*) |
| **Prepaid / Postpaid** | `Pra bayar / Paska bayar` | **Prabayar / Pascabayar** | Attached bound forms `pra-` and `pasca-` per EYD V |
| **Merchant** | `Saudagar / Pedagang` | ***Merchant* / Mitra usaha** | Payment-accepting business partner; retain **Merchant** in POS/QRIS dashboards or use **Mitra usaha** in formal Indonesian copy |

---

## 3. High-Frequency Financial `Kata Baku` & Formatting (KBBI VI & EYD V)

Financial copy requires spotless orthography and exact numeric formatting. Enforce these KBBI VI standard forms and EYD V currency conventions strictly:

| ✅ Kata Baku (KBBI VI) | ❌ Bentuk Tidak Baku | Financial Context & Notes |
| --- | --- | --- |
| **utang** `[Enforced by audit-id.js]` | `hutang` | Always **utang** and **piutang** (*utang usaha*, *rasio utang*) |
| **risiko** `[Enforced by audit-id.js]` | `resiko` | *Profil risiko*, *manajemen risiko*, *risiko gagal bayar* |
| **meterai** `[Enforced by audit-id.js]` | `materai` | Official tax stamp (*bea meterai*, *e-meterai*) |
| **kuitansi** `[Enforced by audit-id.js]` | `kwitansi` | Official payment receipt |
| **miliar** `[Enforced by audit-id.js]` | `milyar` | Billion (`1.000.000.000`) |
| **triliun** `[Enforced by audit-id.js]` | `trilyun` | Trillion (`1.000.000.000.000`) |
| **persentase** `[Enforced by audit-id.js]` | `prosentase` | Interest, fee, or return percentage |
| **penalti** `[Enforced by audit-id.js]` | `pinalti` | Early deposit redemption or late payment penalty |
| **debit** `[Enforced by audit-id.js]` | `debet` | Standard standalone form (*kartu debit*, *saldo debit*); note that Indonesian banking commonly uses the assimilated compound *autodebet* alongside *autodebit* |
| **bilyet** | `biliet` | *Bilyet giro*, *bilyet deposito* |
| **finansial** | `finansiil` | *Perencanaan finansial*, *teknologi finansial* |
| **komersial** | `komersiil` | *Bank komersial*, *kredit komersial* |
| **efektif** | `efektip` | *Saldo efektif*, *suku bunga efektif* |
| **tarif** | `tarip` | *Tarif transfer*, *tarif biaya admin* |
| **nontunai** | `non tunai / non-tunai` | Attached bound prefix `non-` (*transaksi nontunai*) |
| **antarbank** | `antar bank / antar-bank` | Attached bound prefix `antar-` (*transfer antarbank*) |
| **prabayar / pascabayar** | `pra bayar / paska bayar` | Attached bound prefixes `pra-` and `pasca-` |

### EYD V Currency & Number Formatting Rules
- **Rupiah prefix**: Write **`Rp`** directly attached to the first digit with **no period and no space**: ✅ **`Rp150.000`**, **`Rp2.500.000,00`** (never `Rp. 150.000` or `Rp 150.000`).
- **Thousands & decimals**: Use a period (`.`) for thousands and a comma (`,`) for decimals: ✅ **`6,25% p.a.`**, **`Rp1.250.500,50`**.
- **ISO currency code**: Use **`IDR`** with a space only in cross-border FX/SWIFT contexts: **`IDR 150.000`** / **`USD 100,00`** in Indonesian-formatted copy (use period decimals such as `USD 100.00` only when an external SWIFT or payment-rail format mandates it).

---

## 4. Retained Indonesian Fintech Ecosystem & Regulatory Terms

### A. Indonesian Regulators & National Payment Infrastructure (Retain Intact)

| Acronym | Official Expansion & Regulatory Scope |
| --- | --- |
| **BI** | *Bank Indonesia*. Central bank regulating monetary policy and payment systems (PBI No. 22/23/PBI/2020, PBI No. 23/6/PBI/2021, and PBI No. 23/7/PBI/2021). |
| **OJK** | *Otoritas Jasa Keuangan*. Supervises banking, capital markets, non-bank financial institutions, LPBBTI, and ITSK. |
| **LPS** | *Lembaga Penjamin Simpanan*. Deposit insurance corporation; official disclosures state deposits are guaranteed up to the statutory cap and maximum guarantee interest rate. |
| **PPATK** | *Pusat Pelaporan dan Analisis Transaksi Keuangan*. Financial intelligence unit overseeing APU-PPT. |
| **LAPS SJK** | *Lembaga Alternatif Penyelesaian Sengketa Sektor Jasa Keuangan*. Official financial dispute resolution body. |
| **PJP & PIP** | *Penyedia Jasa Pembayaran* (payment service providers per PBI 23/6/PBI/2021) and *Penyelenggara Infrastruktur Sistem Pembayaran* (clearing/settlement operators per PBI 23/7/PBI/2021). |
| **PUJK** | *Pelaku Usaha Jasa Keuangan*. Financial service providers regulated under POJK No. 22/2023. |
| **QRIS** | *Quick Response Code Indonesian Standard*. Write **`QRIS`** directly (*"Bayar dengan QRIS"*, *"Pindai QRIS"*). Avoid redundant `Kode QRIS` when referring to the standard itself because "Code" is already inside the acronym. |
| **BI-FAST** | Real-time 24/7 retail interbank transfer rail operated by Bank Indonesia. |
| **BI-RTGS & SKNBI** | High-value real-time gross settlement (*BI-RTGS*) and national clearing (*Sistem Kliring Nasional Bank Indonesia*). |
| **GPN** | *Gerbang Pembayaran Nasional*. National domestic card payment gateway. |
| **SNAP** | *Standar Nasional Open API Pembayaran*. Bank Indonesia open-banking API standard. |
| **SLIK** | *Sistem Layanan Informasi Keuangan*. OJK credit information registry (replaced legacy *BI Checking*). |
| **RDN** | *Rekening Dana Nasabah*. Segregated investor cash account for capital market settlement. |
| **SBN Ritel** | *Surat Berharga Negara* retail instruments (**ORI**, **SBR**, **SR**, **ST**). |
| **LPBBTI** | *Layanan Pendanaan Bersama Berbasis Teknologi Informasi*. Official OJK term for P2P lending under POJK No. 40/2024; uses **pemberi dana** (lender) and **penerima dana** (borrower). |
| **ITSK** | *Inovasi Teknologi Sektor Keuangan*. OJK digital financial innovation and regulatory sandbox framework under UU P2SK and POJK No. 3/2024. |

### B. Indonesian Fintech Taxonomy (BI & OJK Categories)
When classifying Indonesian fintech verticals in product docs or UX copy, align with the four established Indonesian ecosystem pillars:
1. **Payment, Clearing, and Settlement (*Sistem Pembayaran*)**: *Uang elektronik* (e-money, chip/server-based), *dompet elektronik* (e-wallet), *payment gateway*, QRIS, and BI-FAST rails.
2. **P2P Lending & Crowdfunding (*Pendanaan Bersama / LPBBTI & Urun Dana*)**: Productive/consumer P2P lending (*pemberi dana* & *penerima dana*), *Buy Now, Pay Later* (*Paylater* / BNPL), and *Securities Crowdfunding (SCF)*.
3. **Market Aggregator (*Agregator Keuangan*)**: Digital comparison and origination platforms for credit cards, KTA, KPR, deposits, and insurance.
4. **Risk & Investment Management (*Manajemen Risiko & Investasi*)**: Digital wealth platforms (*reksa dana*, SBN, stocks, gold), *robo-advisor*, and *insurtech*.

### C. Retained Consumer Fintech Loanwords
Retain these established practitioner and consumer terms naturally. Do not invent artificial calques:
- **QRIS, BI-FAST, Virtual Account (VA), Paylater, Cashback, Top up** *(or **Isi saldo**)*
- **Mobile Banking, Internet Banking, PIN, OTP, CVV / CVC**
- **e-Wallet / e-Money** *(use **Dompet elektronik** and **Uang elektronik** in formal BI/OJK compliance disclosures)*

---

## 5. Digital Banking & Payment UX Microcopy Patterns

### A. Action Buttons & Directives (Base Imperatives / Zero-Prefix, Sentence Case)
Use base imperative verbs without `meN-` prefixes, without redundant pronouns, and in Sentence case (capitalizing only the first word and acronyms such as `QRIS` or `VA`):
- `Transfer` $\rightarrow$ **`Transfer`** (or **`Kirim dana`**)
- `Pay now` $\rightarrow$ **`Bayar sekarang`** (never `Membayar sekarang`)
- `Top up balance` $\rightarrow$ **`Isi saldo / Top up`**
- `Withdraw cash` $\rightarrow$ **`Tarik tunai`**
- `Scan QRIS` $\rightarrow$ **`Pindai QRIS`** (or **`Scan QRIS`** in consumer wallets)
- `View statement` $\rightarrow$ **`Lihat mutasi`** / **`Lihat rekening koran`**
- `Download statement` $\rightarrow$ **`Unduh rekening koran`**
- `Apply for loan` $\rightarrow$ **`Ajukan pinjaman`**
- `Disburse funds` $\rightarrow$ **`Cairkan dana`**
- `Open time deposit` $\rightarrow$ **`Buka deposito`**
- `Freeze / Block card` $\rightarrow$ **`Blokir sementara`** / **`Blokir kartu`**
- `Copy VA number` $\rightarrow$ **`Salin nomor VA`**

### B. Transaction & Verification Status Badges
- `Success / Paid` $\rightarrow$ **`Berhasil`** / **`Sudah dibayar`** / **`Lunas`** *(for bills/loans)*
- `Pending payment` $\rightarrow$ **`Menunggu pembayaran`**
- `Processing` $\rightarrow$ **`Sedang diproses…`**
- `Settled` $\rightarrow$ **`Dana masuk`** / **`Selesai (Settled)`**
- `On hold` $\rightarrow$ **`Dana ditahan`**
- `Failed` $\rightarrow$ **`Gagal`**
- `Expired` $\rightarrow$ **`Kedaluwarsa`**
- `Cancelled` $\rightarrow$ **`Dibatalkan`**
- `Under verification` $\rightarrow$ **`Dalam verifikasi`**
- `Overdue` $\rightarrow$ **`Lewat jatuh tempo`**

### C. Trust-Preserving Error & Security Microcopy
When a payment or transfer fails, users immediately fear losing money. Always communicate calmly, avoid blaming the user, and **explicitly state fund safety status**:
- ❌ `Error sistem! Transaksi Anda gagal karena jaringan buruk.` (Alarming, vague on whether money was debited.)
- ✅ **Balance untouched**: *Transaksi belum berhasil diproses. Saldo Anda tidak terpotong. Silakan coba beberapa saat lagi.*
- ✅ **Pending bank confirmation**: *Transaksi sedang diproses oleh bank tujuan. Mohon tunggu hingga {sla} dan jangan mengulang transfer sebelum status diperbarui di Mutasi Rekening.* (Replace `{sla}` with the actual deadline confirmed by the bank or PJP.)
- ❌ `Hati-hati! Jangan pernah bagikan OTP ke siapa pun ya.` (Overly casual `ya` on a security warning.)
- ✅ *Kode OTP bersifat rahasia. Jangan bagikan kode ini kepada siapa pun, termasuk pihak yang mengatasnamakan bank.*
