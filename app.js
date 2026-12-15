/* ==========================================================================
   Kalkulator Keuangan Program (PREU, NDP, OOC, KPB) & Unit Cost OOC
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'kalkulator_program_ui_v4';
  const THEME_KEY = 'kalkulator_preu_theme_v1';

  const COURSE_SCHEMES = {
    kredit_il: {
      code: 'kredit_il',
      label: 'Kredit — Instructor-Led',
      shortLabel: 'Kredit (IL)',
      category: 'kredit',
      defaultTarif: 500000,
      unit: 'SKS'
    },
    nonkredit_il: {
      code: 'nonkredit_il',
      label: 'Non-Kredit — Instructor-Led',
      shortLabel: 'Non-Kredit (IL)',
      category: 'nonkredit',
      defaultTarif: 11111,
      unit: 'Jam'
    },
    nonkredit_sp: {
      code: 'nonkredit_sp',
      label: 'Non-Kredit — Self-Paced',
      shortLabel: 'Non-Kredit (SP)',
      category: 'nonkredit',
      defaultTarif: 5556,
      unit: 'Jam'
    }
  };

  const PROGRAMS_META = [
    { id: 'PREU', code: 'PREU', fullName: 'Pre-University (PREU)', defaultScheme: 'kredit_il', defaultDuration: 2 },
    { id: 'NDP', code: 'NDP', fullName: 'Non-Degree Program (NDP)', defaultScheme: 'nonkredit_il', defaultDuration: 10 },
    { id: 'OOC', code: 'OOC', fullName: 'Open Online Course (OOC)', defaultScheme: 'nonkredit_sp', defaultDuration: 10 }
  ];

  function createEmptyProgramBucket() {
    return {
      splits: {
        paui: { ui: 70, creator: 20, fs: 10 },
        fs: { ui: 50, creator: 20, fs: 30 }
      },
      courses: []
    };
  }

  function createDefaultNdpBucket() {
    return {
      splits: {
        paui: { ui: 70, creator: 20, fs: 10 },
        fs: { ui: 50, creator: 20, fs: 30 }
      },
      courses: [],
      packages: [
        {
          "id": "ndp_pkg_1",
          "name": "LeadSmart: Leadership in Higher Education",
          "peserta": 0,
          "proposedPrice": 405405,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_1_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Lead with Impact: The Psychology of Leadership in Higher Education",
              "lecturer": "- Prof. Corina D.S. Riantoputra, M.Com., Ph.D., - Dr. Mira Sekar Arumi, M.Psi., Psikolog - Dr. Alice Salendu, M.B.A., M.Psi., Psikolog",
              "faculty": "FPSIKOLOGI",
              "tarif": 5556,
              "duration": 30.3,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_1_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Strategi Pengambilan Keputusan Efektif pada Pengelola Pendidikan Tinggi",
              "lecturer": "Dr. Muthia Pramesti, S.E., M.M.",
              "faculty": "FEB",
              "tarif": 5556,
              "duration": 15,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_1_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Dinamika Kekuasaan dan Kepemimpinan dalam Organisasi Pendidikan Tinggi",
              "lecturer": "Dr. Nadia Yovani, M.Si, CertDA",
              "faculty": "FISIP",
              "tarif": 5556,
              "duration": 5,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_1_4",
              "no": 4,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Tata Kelola Risiko Hukum Untuk Pengambil Keputusan (Governing Legal Risk for Decision Makers)",
              "lecturer": "Dr. Fitriana, S.H., M.H",
              "faculty": "FH",
              "tarif": 5556,
              "duration": 20,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_2",
          "name": "ActiveFit Pro: Gaya Hidup Aktif & Performa Olahraga Modern",
          "peserta": 2,
          "proposedPrice": 1081081,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_2_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Exercise for Modern Life: Cara Berolahraga dengan Benar untuk Kesehatan dan Performa Tubuh",
              "lecturer": "Dr. dr. Listya Tresnanti Mirtha, Sp.KO, Subsp.APK(K), MARS",
              "faculty": "FK",
              "tarif": 5556,
              "duration": 10,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_2_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Gizi Seimbang untuk Aktivitas Olahraga Harian",
              "lecturer": "Wahyu Kurnia Yusrin Putra, SKM. MKM.",
              "faculty": "FKM",
              "tarif": 5556,
              "duration": 10,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_2_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Recharge & Recover: Optimalisasi Tidur dan Istirahat Pasca Berolahraga",
              "lecturer": "Ns. Liya Arista, S.Kep., M.Kep.,SP.Kep.M.B",
              "faculty": "FIK",
              "tarif": 5556,
              "duration": 10,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_2_4",
              "no": 4,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Pengantar Psikologi Olahraga dan Latihan",
              "lecturer": "Edward Andriyanto Sutardhio, M.Psi, Psikolog",
              "faculty": "FPSIKOLOGI",
              "tarif": 5556,
              "duration": 10,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_3",
          "name": "Academic Success Bootcamp: Preparing High School Students for University Life",
          "peserta": 2,
          "proposedPrice": 405405,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_3_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Menulis Ilmiah Tanpa Plagiarisme: Penulisan dan Sitasi Akademik (Writing Without Plagiarism: Academic Writing and Citation)",
              "lecturer": "Dr. Noor Fatia Lastika Sari, S.Hum., M.Hum",
              "faculty": "FIB",
              "tarif": 5556,
              "duration": 12.5,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_3_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Penguatan Penalaran Kuantitatif melalui Matematika Keuangan",
              "lecturer": "Fida Fathiyah Addini, M.Si",
              "faculty": "FMIPA",
              "tarif": 5556,
              "duration": 10,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_3_3",
              "no": 3,
              "funding": "fs",
              "scheme": "nonkredit_il",
              "group": "Baru",
              "name": "Literasi dan Pemanfaatan Artificial Intelligence (AI) yang Bertanggung Jawab",
              "lecturer": "Dr. Panca Hadi Putra, B.Sc. (Hons.), S.H., M.Bus., M.Kn",
              "faculty": "Fasilkom",
              "tarif": 11111,
              "duration": 2.5,
              "directCost": 377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_4",
          "name": "Pengenalan Riset Dasar Untuk Siswa Menengah Atas",
          "peserta": 1,
          "proposedPrice": 405405,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_4_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Riset Itu Seru! Langkah Awal jadi Peneliti Muda",
              "lecturer": "- Astari Dwiranti, M.Eng., Ph.D. - Prof. Anom Bowolaksono, Ph.D",
              "faculty": "FMIPA",
              "tarif": 5556,
              "duration": 7.5,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_4_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Pengenalan Riset Bidang Kesehatan untuk Siswa Sekolah Menengah Atas",
              "lecturer": "- apt. Delly Ramadon, M.Farm. Ph.D. - Abdul Kadir, S.K.M., M.Sc. - Dr. Linda Erlina, M.Farm",
              "faculty": "FFARMASI",
              "tarif": 5556,
              "duration": 10,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_4_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Riset Bidang Sosial Humaniora",
              "lecturer": "- Dr. Yeni Budi Rachman - Dr. Wiwit Ratnasari - Dr. Raisye Soleh Haghia - Shuri M. Gietty, PhD.",
              "faculty": "FIB",
              "tarif": 5556,
              "duration": 7.5,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_4_4",
              "no": 4,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Future Scientist: Inovasi Material Sains dan Teknologi Berkelanjutan dari Sumber Daya Alam.",
              "lecturer": "- Dewangga Oky Bagus Apriandanu, S.Si, M.Si, Ph.D - Dr. Muhamad Frendy Setyawan, S.SI., M.Ked.Trop.",
              "faculty": "FMIPA",
              "tarif": 5556,
              "duration": 7.5,
              "directCost": 16377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_5",
          "name": "Fondasi Data Science dan Big Data",
          "peserta": 6,
          "proposedPrice": 900900,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_5_1",
              "no": 1,
              "funding": "fs",
              "scheme": "nonkredit_il",
              "group": "Baru",
              "name": "Statistika",
              "lecturer": "Dr. Prima Dewi Purnamasari, S.T., M.Sc",
              "faculty": "FT",
              "tarif": 11111,
              "duration": 35,
              "directCost": 377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_5_2",
              "no": 2,
              "funding": "fs",
              "scheme": "nonkredit_il",
              "group": "Baru",
              "name": "Pemrograman Berorientasi Objek dan Praktik",
              "lecturer": "Dr. Ruki Harwahyu, S.T., M.T., M.Sc",
              "faculty": "FT",
              "tarif": 11111,
              "duration": 35,
              "directCost": 377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_5_3",
              "no": 3,
              "funding": "fs",
              "scheme": "nonkredit_il",
              "group": "Baru",
              "name": "Teknologi Big Data",
              "lecturer": "I Gde Dharma Nugraha, S.T., M.T., Ph.D",
              "faculty": "FT",
              "tarif": 11111,
              "duration": 35,
              "directCost": 377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_6",
          "name": "Cybersecurity",
          "peserta": 9,
          "proposedPrice": 270270,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_6_1",
              "no": 1,
              "funding": "fs",
              "scheme": "nonkredit_il",
              "group": "Baru",
              "name": "Pengantar Analisis Malware",
              "lecturer": "Yan Maraden, S.T., M.T., M.Sc.",
              "faculty": "FT",
              "tarif": 11111,
              "duration": 15,
              "directCost": 377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_6_2",
              "no": 2,
              "funding": "fs",
              "scheme": "nonkredit_il",
              "group": "Baru",
              "name": "Computer Forensic",
              "lecturer": "Dr. Ruki Harwahyu, S.T., M.T., M.Sc",
              "faculty": "FT",
              "tarif": 11111,
              "duration": 15,
              "directCost": 377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_7",
          "name": "Integrasi AI, Sains Data dan Teknologi Geospasial",
          "peserta": 8,
          "proposedPrice": 675675,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_7_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Pengantar Kecerdasan Buatan",
              "lecturer": "Dr. Prima Dewi Purnamasari, M.T., M.Sc.",
              "faculty": "FT",
              "tarif": 5556,
              "duration": 10,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_7_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Data Understanding",
              "lecturer": "Devvi Sarwinda, M.Kom.",
              "faculty": "FMIPA",
              "tarif": 5556,
              "duration": 26,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_7_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Inovasi Teknologi Geospasial di Bidang Agrikultur",
              "lecturer": "Iqbal Putut As Shidiq, M.Sc., Ph.D",
              "faculty": "FMIPA",
              "tarif": 5556,
              "duration": 2,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_8",
          "name": "Perubahan Sosial dan Administrasi",
          "peserta": 9,
          "proposedPrice": 270270,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_8_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Ekonomi Sektor Publik",
              "lecturer": "Muhamad Imam Alfie Syarien, MPA",
              "faculty": "FIA",
              "tarif": 5556,
              "duration": 7.5,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_8_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Perencanaan Sumber Daya Manusia",
              "lecturer": "Dr. Muhammad Ramaditya, BBA,, M.Sc.",
              "faculty": "FIA",
              "tarif": 5556,
              "duration": 3.75,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_8_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Migrasi dan Multikulturalisme",
              "lecturer": "Dr. Riska Sri Handayani, S.I.P., M.A.",
              "faculty": "SPPB",
              "tarif": 5556,
              "duration": 3,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_9",
          "name": "Geosains: Bumi dan Sumber Dayanya",
          "peserta": 1,
          "proposedPrice": 360360,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_9_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Pengantar Fisika Batuan Digital",
              "lecturer": "Dr. Muhammad Bisri Mustofa, S.Pd., M.Si",
              "faculty": "FMIPA",
              "tarif": 5556,
              "duration": 15,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_9_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Geologi Dasar",
              "lecturer": "Asri Oktavioni Indraswati, S.T., M.Sc",
              "faculty": "FMIPA",
              "tarif": 5556,
              "duration": 5,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_10",
          "name": "Sains Terapan untuk Kehidupan Modern: Material, Korosi, dan Cahaya",
          "peserta": 1,
          "proposedPrice": 405405,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_10_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Teknologi Material Untuk Komponen Sepeda",
              "lecturer": "Dr. Wahyuaji Narottama Putra, S.T., M.T.",
              "faculty": "FT",
              "tarif": 5556,
              "duration": 2,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_10_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Polarisasi Cahaya dan Beberapa Aplikasi",
              "lecturer": "Efta Yudiarsah, M.Si., Ph.D.",
              "faculty": "FMIPA",
              "tarif": 5556,
              "duration": 5,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_10_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Termodinamika Korosi",
              "lecturer": "Anawati, S.Si., M.Sc., Ph.D",
              "faculty": "FMIPA",
              "tarif": 5556,
              "duration": 9,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_11",
          "name": "Sinergi Teknologi Bangunan, Kesehatan Lingkungan, dan Inklusivitas Sosial dalam Menciptakan Lingkungan Berkelanjutan",
          "peserta": 5,
          "proposedPrice": 675675,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_11_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Topik Khusus Teknologi Bangunan - Bangunan Hemat Energi",
              "lecturer": "Dr.-Ing. Ir. Ova Candra Dewi, S.T., M.Sc., GP, IPU.",
              "faculty": "FT",
              "tarif": 5556,
              "duration": 7,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_11_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Menciptakan Kota untuk Semua: Pengantar Kota Inklusif",
              "lecturer": "Dr. Husnul Fitri, S.Psi., M.Si.",
              "faculty": "SPPB",
              "tarif": 5556,
              "duration": 6,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_11_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Bahaya Kesehatan Lingkungan dalam Aktivitas Industri",
              "lecturer": "Fitri Kurniasari, S.K.M., M.K.K.K., Ph.D",
              "faculty": "FKM",
              "tarif": 5556,
              "duration": 7,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_12",
          "name": "Kompetensi Keuangan Terapan",
          "peserta": 7,
          "proposedPrice": 540540,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_12_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Pemotongan PPh 21 untuk Karyawan",
              "lecturer": "Dr. Neni Susilawati, S.Sos., M.A., CertDA., CSRS.",
              "faculty": "FIA",
              "tarif": 5556,
              "duration": 14,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_12_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Penilaian Obligasi",
              "lecturer": "Maulana Malik, S.Si., M.Si., Ph.D.",
              "faculty": "FMIPA",
              "tarif": 5556,
              "duration": 20,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_12_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "ISAK 35 Penyajian Laporan Keuangan Entitas Non Laba",
              "lecturer": "Arthaingan H Mutiha",
              "faculty": "VOKASI",
              "tarif": 5556,
              "duration": 9,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_12_4",
              "no": 4,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Akuntansi Aset Tetap",
              "lecturer": "Arthaingan H Mutiha",
              "faculty": "VOKASI",
              "tarif": 5556,
              "duration": 10,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_13",
          "name": "Kesehatan (Health)",
          "peserta": 3,
          "proposedPrice": 540540,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_13_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Pengantar Kedokteran Penerbangan",
              "lecturer": "dr. Ferdi Afian, Sp.KP",
              "faculty": "FK",
              "tarif": 5556,
              "duration": 15,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_13_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Peranan K3 dalam Melindungi Kesehatan dan Keselamatan Pekerjan",
              "lecturer": "Abdul Kadir SKM, M.Sc",
              "faculty": "FKM",
              "tarif": 5556,
              "duration": 40,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_13_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Pneumonia: Pembunuh Utama Balita yang Terlupakan",
              "lecturer": "Dr. dr. Nastiti Kaswandani, Sp.A(K)",
              "faculty": "FK",
              "tarif": 5556,
              "duration": 10,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_14",
          "name": "Kelas Holistik untuk Pengembangan Diri, Karier, dan Keluarga",
          "peserta": 9,
          "proposedPrice": 630630,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_14_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Manajemen Emosi pada Anak Usia Dini",
              "lecturer": "Prof. Farida Kurniawati, S.Psi., M.Sp.Ed., Ph.D., Psikolog",
              "faculty": "FPSIKOLOGI",
              "tarif": 5556,
              "duration": 7,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_14_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Edukasi Seks Usia Dini",
              "lecturer": "Prof. Farida Kurniawati, S.Psi., M.Sp.Ed., Ph.D., Psikolog",
              "faculty": "FPSIKOLOGI",
              "tarif": 5556,
              "duration": 7,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_14_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Mengenal Diri dan Merencanakan Kehidupan",
              "lecturer": "Prof. Dr. Rose Mini Agoes Salim, M.Psi., Psikolog",
              "faculty": "FPSIKOLOGI",
              "tarif": 5556,
              "duration": 11,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_14_4",
              "no": 4,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Ergonomi",
              "lecturer": "Prof. Dr. Indri Hapsari Susilowati, S.K.M., M.K.K.K",
              "faculty": "FKM",
              "tarif": 5556,
              "duration": 10,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_15",
          "name": "Pengobatan Rasional",
          "peserta": 5,
          "proposedPrice": 270270,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_15_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Rational Self Medication",
              "lecturer": "Dr. apt. Desak Gede Budi Krisnamurti, M.Biomed",
              "faculty": "FK",
              "tarif": 5556,
              "duration": 10,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_15_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Optimalisasi Peran Remaja dalam Pencegahan Stunting dan Anemia Melalui Pemanfaatan Herbal",
              "lecturer": "dr. Ilham Utama Surya, SpOG",
              "faculty": "FK",
              "tarif": 5556,
              "duration": 13,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_16",
          "name": "Bisnis dan Start-Up 101: Ubah Ide Jadi Income",
          "peserta": 15,
          "proposedPrice": 270270,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_16_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Pengantar Bisnis",
              "lecturer": "Aswin Dewanto Hadisumarto, SE., MIA",
              "faculty": "FEB",
              "tarif": 5556,
              "duration": 14,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_16_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Introduction to Entrepreneur Behavior: From Idea to Impact",
              "lecturer": "Aswin Dewanto Hadisumarto, SE., MIA",
              "faculty": "FEB",
              "tarif": 5556,
              "duration": 14,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_16_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Start Up 101: Strategi Membangun Start Up Mulai dari 0",
              "lecturer": "Dr.Muthia Pramesti, SE, MM",
              "faculty": "FEB",
              "tarif": 5556,
              "duration": 14,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_17",
          "name": "Strategi Bisnis Berbasis Data: Dari Analisis hingga Proyeksi Keuangan",
          "peserta": 11,
          "proposedPrice": 450450,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_17_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Dasar-Dasar Analitik Bisnis",
              "lecturer": "Feri Priatna, S.E., M.Sc., CertDA",
              "faculty": "FEB",
              "tarif": 5556,
              "duration": 8,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_17_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Analisis Preskriptif",
              "lecturer": "Nurul Husnah, A.Md.A.K., S.E., M.S.Ak",
              "faculty": "FEB",
              "tarif": 5556,
              "duration": 10,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_17_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Dasar Pemodelan Keuangan",
              "lecturer": "Luluk Widyawati, PhD",
              "faculty": "FEB",
              "tarif": 5556,
              "duration": 8,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        },
        {
          "id": "ndp_pkg_18",
          "name": "Produk Farmasi: Dari Hulu ke Hilir",
          "peserta": 4,
          "proposedPrice": 450450,
          "allocationMode": "duration",
          "courses": [
            {
              "id": "nc_18_1",
              "no": 1,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Pharmacist Patient Counseling Series: Diabetes Mellitus",
              "lecturer": "apt. Larasati Arrum Kusumawardani, M.Si",
              "faculty": "FFARMASI",
              "tarif": 5556,
              "duration": 5,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_18_2",
              "no": 2,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Pengantar Sistem Manajemen Mutu di Industri Farmasi",
              "lecturer": "Dr. apt. Kurnia Sari Setio Putri, M.Farm",
              "faculty": "FFARMASI",
              "tarif": 5556,
              "duration": 3,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            },
            {
              "id": "nc_18_3",
              "no": 3,
              "funding": "paui",
              "scheme": "nonkredit_sp",
              "group": "Baru",
              "name": "Pembuatan Model Hewan Coba pada Uji preklinik bagian dari Pengembangan Obat",
              "lecturer": "apt. Tri Wahyuni, M.Biomed., Ph.D.",
              "faculty": "FFARMASI",
              "tarif": 5556,
              "duration": 3,
              "directCost": 12377500,
              "honorPph21Rate": 5,
              "pph21Rate": 5
            }
          ]
        }
      ]
    };
  }

  function createDefaultOocBucket() {
    return {
      splits: {
        paui: { ui: 70, creator: 20, fs: 10 },
        fs: { ui: 50, creator: 20, fs: 30 }
      },
      courses: [
        {
          "id": "ooc_1",
          "no": 1,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Psikologi & HIV: Memahami, Mencegah, Menangani",
          "lecturer": "Bona Sardo Hasoloan Hutahaean, S.Psi., M.Psi., Psikolog",
          "faculty": "FPSIKOLOGI",
          "tarif": 5556,
          "peserta": 9,
          "duration": 15,
          "proposedPrice": 225225,
          "directCost": 6377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_2",
          "no": 2,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Membangun Budaya Well-Being di Instansi Pemerintah: Kunci Retensi dan Inovasi ASN Muda",
          "lecturer": "Dr. Lina Miftahul Jannah, M.Si.",
          "faculty": "FIA",
          "tarif": 5556,
          "peserta": 9,
          "duration": 10,
          "proposedPrice": 225225,
          "directCost": 4377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_3",
          "no": 3,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "AI Prediktif untuk Penemuan Obat: Transformasi Riset Farmasi Modern",
          "lecturer": "apt. Callista Andinie Mulyadi",
          "faculty": "FARMASI",
          "tarif": 5556,
          "peserta": 3,
          "duration": 15,
          "proposedPrice": 225225,
          "directCost": 4377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_4",
          "no": 4,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Produk Halal: Implementasi dan Sertifikasi",
          "lecturer": "apt. Astried Leonyza, M.Farm",
          "faculty": "FARMASI",
          "tarif": 5556,
          "peserta": 2,
          "duration": 10,
          "proposedPrice": 270270,
          "directCost": 6377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_5",
          "no": 5,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Penyakit Degeneratif: Obat vs Herbal",
          "lecturer": "apt. Tri Wahyuni, M.Biomed. Ph.D",
          "faculty": "FARMASI",
          "tarif": 5556,
          "peserta": 4,
          "duration": 6,
          "proposedPrice": 225225,
          "directCost": 6377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_6",
          "no": 6,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "What’s in Your Skin Routine? The Science and Safety Behind Your Cosmetics",
          "lecturer": "Dr. Eng. apt. Ayun Erwina Arifianti, M.Farm.",
          "faculty": "FARMASI",
          "tarif": 5556,
          "peserta": 2,
          "duration": 24,
          "proposedPrice": 225225,
          "directCost": 5377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_7",
          "no": 7,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Teknik Excel & Statistik Terapan untuk Analitik Data Bisnis",
          "lecturer": "Machmudin Eka Prasetya S.E., Ak., M.Ak, CA., Ph.D",
          "faculty": "FEB",
          "tarif": 5556,
          "peserta": 30,
          "duration": 5,
          "proposedPrice": 225225,
          "directCost": 6377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_8",
          "no": 8,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Swamedikasi Rasional (Rational Self Medication)",
          "lecturer": "Dr. Apt. Desak Gede Budi Krisnamuri, S.Farm., M.Biomed",
          "faculty": "FK",
          "tarif": 5556,
          "peserta": 6,
          "duration": 10,
          "proposedPrice": 180180,
          "directCost": 2044167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_9",
          "no": 9,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Kedokteran Penerbangan Haji dan Umrah",
          "lecturer": "dr. Ferdi Afian, Sp.KP",
          "faculty": "FK",
          "tarif": 5556,
          "peserta": 1,
          "duration": 25,
          "proposedPrice": 315315,
          "directCost": 6377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_10",
          "no": 10,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "The future doctor’s blueprint: career and character essentials",
          "lecturer": "Dr. dr. Rita Mustika, M.Epid",
          "faculty": "FK",
          "tarif": 5556,
          "peserta": 4,
          "duration": 12,
          "proposedPrice": 405405,
          "directCost": 5377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_11",
          "no": 11,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Indonesian Idle: A History of Leisure, Luxury, and Landscapes",
          "lecturer": "Yudi Bachrioktora, M.A",
          "faculty": "FIB",
          "tarif": 5556,
          "peserta": 5,
          "duration": 25,
          "proposedPrice": 180180,
          "directCost": 5377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_12",
          "no": 12,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Introduction to Construction Digitalisation",
          "lecturer": "Titi Sari Nurul R, S.T., M.Sc., Ph.D.",
          "faculty": "FT",
          "tarif": 5556,
          "peserta": 5,
          "duration": 10,
          "proposedPrice": 180180,
          "directCost": 5377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_13",
          "no": 13,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Chemical Process Simulation",
          "lecturer": "Ir. Rahma Muthia, S.T., M.Sc., Ph.D.",
          "faculty": "FT",
          "tarif": 5556,
          "peserta": 8,
          "duration": 8,
          "proposedPrice": 225225,
          "directCost": 5377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_14",
          "no": 14,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Architecture Heritage in Indonesia",
          "lecturer": "Elita Nuraeny, S.Ars., M.A.",
          "faculty": "FT",
          "tarif": 5556,
          "peserta": 3,
          "duration": 5,
          "proposedPrice": 180180,
          "directCost": 5377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_15",
          "no": 15,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Generative AI: Pengetahuan Essensial bagi Profesional Data dan Teknik Program",
          "lecturer": "Devvi Sarwinda, S.Si, M.Kom",
          "faculty": "FMIPA",
          "tarif": 5556,
          "peserta": 6,
          "duration": 15,
          "proposedPrice": 270270,
          "directCost": 6377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_16",
          "no": 16,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Thinking Sociologically: Building Essential Thinking Skills for a Complex World",
          "lecturer": "Raphaella Dewantari Dwianto, M.A. , Ph.D.",
          "faculty": "FISIP",
          "tarif": 5556,
          "peserta": 13,
          "duration": 14,
          "proposedPrice": 180180,
          "directCost": 5377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_17",
          "no": 17,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "From Atoms to Solar Cells: Physics of Quantum Materials",
          "lecturer": "Dr. Adam Badra Cahaya",
          "faculty": "FMIPA",
          "tarif": 5556,
          "peserta": 1,
          "duration": 10,
          "proposedPrice": 405405,
          "directCost": 5377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_18",
          "no": 18,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Aplikasi Pelayanan Kesehatan Kerja",
          "lecturer": "Dr. Eng. Stevan Deby Anbiya Muhamad Sunarno, SKM, MKKK",
          "faculty": "FKM",
          "tarif": 5556,
          "peserta": 5,
          "duration": 25,
          "proposedPrice": 225225,
          "directCost": 4377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_19",
          "no": 19,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Manajemen Gizi Bencana",
          "lecturer": "Dr. Fatmah, SKM, MSc.",
          "faculty": "SPPB",
          "tarif": 5556,
          "peserta": 1,
          "duration": 10,
          "proposedPrice": 315315,
          "directCost": 4377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_20",
          "no": 20,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Fisioterapi Dada I – Latihan Pernapasan",
          "lecturer": "Riza Pahlawi, Str.Ftr., M.Kes.",
          "faculty": "VOKASI",
          "tarif": 5556,
          "peserta": 2,
          "duration": 12,
          "proposedPrice": 225225,
          "directCost": 6377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_21",
          "no": 21,
          "funding": "paui",
          "scheme": "nonkredit_sp",
          "group": "Baru",
          "name": "Smart News, Safe AI: Digital Ethics and Accountability for Future Journalists",
          "lecturer": "Peny Meliaty Hutabarat, S.Sos., MSM",
          "faculty": "VOKASI",
          "tarif": 5556,
          "peserta": 2,
          "duration": 6,
          "proposedPrice": 405405,
          "directCost": 5377500,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_22",
          "no": 22,
          "funding": "paui",
          "scheme": "kredit_il",
          "group": "Baru",
          "name": "OOCs Kredit 2026: Produksi Acara Non Berita di Radio",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 32,
          "duration": 2,
          "proposedPrice": 225225,
          "directCost": 6395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_23",
          "no": 23,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOC Kredit 2026: Bahasa Jepang dalam Komunikasi Lintas Budaya",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 3,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_24",
          "no": 24,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Dasar Teknologi Pengelolaan Informasi",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 6,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_25",
          "no": 25,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Dasar-dasar Ilmu Perpustakaan, Informasi, dan Kearsipan",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 2,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_26",
          "no": 26,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Dasar-dasar Organisasi Informasi",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 3,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_27",
          "no": 27,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Dinamika Budaya Kontemporer Taiwan",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 0,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_28",
          "no": 28,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Etika Terapan",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 6,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_29",
          "no": 29,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Etnisitas di Prancis",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 4,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_30",
          "no": 30,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Hukum Kesehatan",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 44,
          "duration": 2,
          "proposedPrice": 225225,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_31",
          "no": 31,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Kebudayaan Indonesia",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 15,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_32",
          "no": 32,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Keterampilan Bahasa Isyarat",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 0,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_33",
          "no": 33,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Literasi Digital",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 3,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_34",
          "no": 34,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Makanan dan Praktik Kuliner Nusantara",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 0,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_35",
          "no": 35,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Migrasi dan Identitas Transnasional di Eropa",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 2,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_36",
          "no": 36,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "OOCs Kredit 2026: Religi Jawa",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 2,
          "duration": 3,
          "proposedPrice": 315315,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_37",
          "no": 37,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "MOOCs FIB UI 2025 Bahasa Jepang dalam Komunikasi Lintas Budaya",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 1,
          "duration": 3,
          "proposedPrice": 270270,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_38",
          "no": 38,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "MOOCs FIB UI 2025 Makanan dan Praktik Kuliner Nusantara",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 1,
          "duration": 3,
          "proposedPrice": 270270,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_39",
          "no": 39,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "MOOCs FIB UI Genap 2024/2025 Bahasa Jepang dalam Komunikasi Lintas Budaya (Berbayar)",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 1,
          "duration": 3,
          "proposedPrice": 180180,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_40",
          "no": 40,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "MOOCs FIB UI Genap 2024/2025 Dasar Teknologi Pengelolaan Informasi (Berbayar)",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 1,
          "duration": 3,
          "proposedPrice": 180180,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_41",
          "no": 41,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "MOOCs FIB UI Genap 2024/2025 Dasar-dasar Ilmu Perpustakaan, Informasi, dan Kearsipan (Berbayar)",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 1,
          "duration": 3,
          "proposedPrice": 180180,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_42",
          "no": 42,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "MOOCs FIB UI Genap 2024/2025 Dasar-Dasar Organisasi Informasi (Berbayar)",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 1,
          "duration": 3,
          "proposedPrice": 180180,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        },
        {
          "id": "ooc_43",
          "no": 43,
          "funding": "fs",
          "scheme": "kredit_il",
          "group": "Rerun",
          "name": "MOOCs FIB UI Genap 2024/2025 Literasi Digital (Berbayar)",
          "lecturer": "",
          "faculty": "",
          "tarif": 500000,
          "peserta": 1,
          "duration": 3,
          "proposedPrice": 180180,
          "directCost": 395167,
          "honorPph21Rate": 5,
          "pph21Rate": 5
        }
      ]
    };
  }

  function normalizeProgramBucket(b, isNdp = false) {
    const base = isNdp ? createDefaultNdpBucket() : createEmptyProgramBucket();
    if (!b) return base;
    const splits = {
      paui: { ui: 70, creator: 20, fs: 10, ...(b.splits && b.splits.paui) },
      fs: { ui: 50, creator: 20, fs: 30, ...(b.splits && b.splits.fs) }
    };
    let courses;
    if (Array.isArray(b.courses)) {
      courses = b.courses.map(c => ({ ...c, funding: c.funding === 'fs' ? 'fs' : 'paui' }));
    } else {
      courses = [
        ...(Array.isArray(b.pauiCourses) ? b.pauiCourses.map(c => ({ ...c, funding: 'paui' })) : []),
        ...(Array.isArray(b.fsCourses) ? b.fsCourses.map(c => ({ ...c, funding: 'fs' })) : [])
      ];
    }
    const out = { splits, courses };
    if (isNdp) out.packages = Array.isArray(b.packages) ? b.packages : base.packages;
    return out;
  }

  // =========================================================================
  // DEFAULT STATE (PREU preloaded from HITUNG_PREU.xlsx + NDP, OOC)
  // =========================================================================
  function getDefaultState() {
    return {
      formulaMode: 'corrected', // 'corrected' | 'excel'
      roundingRule: 'ceil_50000', // matches HITUNG_PREU.xlsx 10/10
      activeTab: 'program',
      activeProgram: 'PREU',
      courseSearch: '',
      courseFilter: 'all',
      programs: {
        PREU: {
          splits: {
            paui: { ui: 70, creator: 20, fs: 10 },
            fs: { ui: 50, creator: 20, fs: 30 }
          },
          courses: [
            { id: 'p1', no: 1, funding: 'paui', scheme: 'kredit_il', group: 'Baru', name: 'Pre-University 2026 Ilmu Bumi', tarif: 500000, peserta: 45, duration: 2, proposedPrice: 250000, directCost: 2044167 },
            { id: 'p2', no: 2, funding: 'paui', scheme: 'kredit_il', group: 'Baru', name: 'Pre-University 2026 Pengantar Ilmu Kesehatan dan Kedokteran Gigi (PIKKG)', tarif: 500000, peserta: 5, duration: 2, proposedPrice: 300000, directCost: 2044167 },
            { id: 'p3', no: 3, funding: 'paui', scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Pengantar Bisnis', tarif: 500000, peserta: 130, duration: 2, proposedPrice: 200000, directCost: 2044167 },
            { id: 'p4', no: 4, funding: 'paui', scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Hukum Kesehatan', tarif: 500000, peserta: 94, duration: 2, proposedPrice: 200000, directCost: 2044167 },
            { id: 'p5', no: 5, funding: 'paui', scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Analisis Farmasi Dasar', tarif: 500000, peserta: 15, duration: 2, proposedPrice: 500000, directCost: 2044167 },
            { id: 'p6', no: 6, funding: 'paui', scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Sosiologi Organisasi dan Institusi', tarif: 500000, peserta: 71, duration: 3, proposedPrice: 300000, directCost: 2044167 },
            { id: 'p7', no: 7, funding: 'paui', scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Etika dan Pengembangan Pribadi', tarif: 500000, peserta: 40, duration: 3, proposedPrice: 300000, directCost: 2044167 },
            { id: 'p8', no: 8, funding: 'paui', scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Fisika Komputasi', tarif: 500000, peserta: 30, duration: 4, proposedPrice: 600000, directCost: 2044167 },
            { id: 'f1', no: 9, funding: 'fs', scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Biologi Umum', tarif: 500000, peserta: 78, duration: 2, proposedPrice: 200000, directCost: 377500 },
            { id: 'f2', no: 10, funding: 'fs', scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Fisiologi Tumbuhan', tarif: 500000, peserta: 2, duration: 3, proposedPrice: 250000, directCost: 377500 }
          ]
        },
        NDP: createDefaultNdpBucket(),
        OOC: createDefaultOocBucket()
      },
      unitCost: {
        scenarios: [
          { label: 'Konservatif', peserta: 25 },
          { label: 'Moderat', peserta: 50 },
          { label: 'Optimistis', peserta: 100 }
        ],
        margins: [20, 25, 30],
        simPeserta: 50,
        programs: [
          { id: 'en', code: 'A', name: 'MOOCs Bahasa Inggris', funding: 22000000, usefulYears: 3, opKey: 'en' },
          { id: 'id2025', code: 'B', name: 'MOOCs Bahasa Indonesia (2025)', funding: 18000000, usefulYears: 3, opKey: 'id2025' },
          { id: 'preu2026', code: 'C', name: 'PREU Bahasa Indonesia (2026)', funding: 5000000, usefulYears: 3, opKey: 'id2026' }
        ]
      },
      operasional: {
        salary: 6000000,
        hoursPerDay: 8,
        daysPerMonth: 20,
        programs: {
          en: {
            name: 'MOOCs Bahasa Inggris',
            items: [
              { id: 'en_b', name: 'B. Maintenance & update minor', hours: 6, manualCost: null },
              { id: 'en_c', name: 'C. Quality Control', hours: 4, manualCost: null },
              { id: 'en_d', name: 'D. Admin LMS', hours: 3, manualCost: null }
            ]
          },
          id2025: {
            name: 'MOOCs Bahasa Indonesia 2025',
            items: [
              { id: 'id25_b', name: 'B. Maintenance & update minor', hours: 5, manualCost: null },
              { id: 'id25_c', name: 'C. Quality Control', hours: 3, manualCost: null },
              { id: 'id25_d', name: 'D. Admin LMS', hours: 2, manualCost: null },
              { id: 'id25_e', name: 'Admin Espay (biaya tetap)', hours: null, manualCost: 20167 }
            ]
          },
          id2026: {
            name: 'MOOCs Bahasa Indonesia 2026 (PREU)',
            items: [
              { id: 'id26_b', name: 'B. Maintenance & update minor', hours: 5, manualCost: null },
              { id: 'id26_c', name: 'C. Quality Control', hours: 3, manualCost: null },
              { id: 'id26_d', name: 'D. Admin LMS', hours: 2, manualCost: null },
              { id: 'id26_e', name: 'Admin Espay (biaya tetap)', hours: null, manualCost: 2500 }
            ]
          }
        }
      },
      biayaUser: {
        licenses: [
          { id: 'l1', name: 'Zoom', totalPrice: 1599999998.4, paidCount: 1499, freeCount: 60000 },
          { id: 'l2', name: 'Adobe', totalPrice: 1081892580, paidCount: 1000, freeCount: 0 },
          { id: 'l3', name: 'Office 365', totalPrice: 3199997577, paidCount: 92700, freeCount: 0 },
          { id: 'l4', name: 'GWS', totalPrice: 1633365000, paidCount: 45000, freeCount: 0 }
        ],
        isps: [
          { id: 'i1', name: 'ISP Indosat', totalPrice: 3078714598.24, students: 53400, staff: 6000 },
          { id: 'i2', name: 'ISP CNI', totalPrice: 2943720000, students: 53400, staff: 6000 }
        ],
        dppdStaff: 27
      }
    };
  }

  function normalizeOperasional(op, defOp) {
    if (!op || !op.programs) return defOp;
    const out = {
      salary: op.salary ?? defOp.salary,
      hoursPerDay: op.hoursPerDay ?? defOp.hoursPerDay,
      daysPerMonth: op.daysPerMonth ?? defOp.daysPerMonth,
      programs: {}
    };
    for (const key of Object.keys(defOp.programs)) {
      const p = op.programs[key];
      if (!p) {
        out.programs[key] = defOp.programs[key];
      } else if (Array.isArray(p.items)) {
        out.programs[key] = p;
      } else {
        // Migrate legacy hoursB / hoursC / hoursD / espay into editable items[]
        const items = [
          { id: `${key}_b`, name: 'B. Maintenance & update minor', hours: Number(p.hoursB ?? 0), manualCost: null },
          { id: `${key}_c`, name: 'C. Quality Control', hours: Number(p.hoursC ?? 0), manualCost: null },
          { id: `${key}_d`, name: 'D. Admin LMS', hours: Number(p.hoursD ?? 0), manualCost: null }
        ];
        if (p.espay !== null && p.espay !== undefined) {
          items.push({ id: `${key}_e`, name: 'Admin Espay (biaya tetap)', hours: null, manualCost: Number(p.espay) });
        }
        out.programs[key] = { name: p.name || defOp.programs[key].name, items };
      }
    }
    // Preserve any user-added custom operational programs (e.g., NDP, OOC, etc.)
    for (const [key, p] of Object.entries(op.programs)) {
      if (!out.programs[key] && p && Array.isArray(p.items)) {
        out.programs[key] = p;
      }
    }
    return out;
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.programs || !parsed.programs.PREU || !parsed.biayaUser) return getDefaultState();
      const def = getDefaultState();
      PROGRAMS_META.forEach(pm => {
        parsed.programs[pm.id] = normalizeProgramBucket(parsed.programs[pm.id], pm.id === 'NDP');
      });
      const merged = { ...def, ...parsed, operasional: normalizeOperasional(parsed.operasional, def.operasional) };
      if (!PROGRAMS_META.some(pm => pm.id === merged.activeProgram)) {
        merged.activeProgram = 'PREU';
      }
      return merged;
    } catch {
      return getDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore */ }
  }

  // =========================================================================
  // THEME
  // =========================================================================
  function initTheme() {
    let theme = 'light';
    try { theme = localStorage.getItem(THEME_KEY) || 'light'; } catch { /* ignore */ }
    applyTheme(theme);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀' : '☾';
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* ignore */ }
  }

  // =========================================================================
  // PURE CALCULATION ENGINE
  // =========================================================================
  function num(v) {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  }

  function roundCoursePrice(rawPrice, rule) {
    if (rawPrice <= 0) return 0;
    switch (rule) {
      case 'ceil_50000': return Math.ceil(rawPrice / 50000) * 50000;
      case 'ceil_10000': return Math.ceil(rawPrice / 10000) * 10000;
      case 'ceil_5000':  return Math.ceil(rawPrice / 5000) * 5000;
      case 'ceil_1000':  return Math.ceil(rawPrice / 1000) * 1000;
      case 'round_1000': return Math.round(rawPrice / 1000) * 1000;
      case 'exact':      return Math.round(rawPrice);
      default:           return Math.ceil(rawPrice / 50000) * 50000;
    }
  }

  const PPH21_RATES = [5, 10, 15, 20, 25, 30, 35];

  function computeSingleCourse(c, split, roundingRule) {
    const scheme = COURSE_SCHEMES[c.scheme] || COURSE_SCHEMES.kredit_il;
    const tarif = num(c.tarif);
    const peserta = num(c.peserta);
    const duration = num(c.duration);
    const proposedPrice = num(c.proposedPrice);
    const directCost = num(c.directCost);

    const ppn = Math.round(proposedPrice * 0.11);
    const rawCoursePrice = proposedPrice + ppn;
    const hargaCourse = roundCoursePrice(rawCoursePrice, roundingRule);

    const omzet = peserta * hargaCourse;
    const baseHonor = tarif * duration;
    const honor = omzet < baseHonor ? -baseHonor : baseHonor;
    const honorPph21Rate = c.honorPph21Rate !== undefined && c.honorPph21Rate !== null ? num(c.honorPph21Rate) : 5;
    const honorPph21 = honor > 0 ? honor * (honorPph21Rate / 100) : 0;
    const netto = honor < 0 ? (omzet - directCost - ppn) : (omzet - directCost - ppn - honor);

    const rUI = num(split.ui) / 100;
    const rCr = num(split.creator) / 100;
    const rFS = num(split.fs) / 100;
    const ui = netto * rUI;
    const creator = netto * rCr;
    const fs = netto * rFS;
    const pph21Rate = c.pph21Rate !== undefined && c.pph21Rate !== null ? num(c.pph21Rate) : 5;
    const pph21 = creator * (pph21Rate / 100);
    const creatorNet = creator - pph21;

    const bepPeserta = hargaCourse > 0 ? Math.ceil((directCost + ppn + baseHonor) / hargaCourse) : 0;
    const isDeficit = honor < 0 || netto < 0;

    return {
      ...c,
      schemeMeta: scheme,
      ppn,
      rawCoursePrice,
      hargaCourse,
      omzet,
      baseHonor,
      honor,
      honorPph21Rate,
      honorPph21,
      netto,
      ui,
      creator,
      pph21Rate,
      pph21,
      creatorNet,
      fs,
      bepPeserta,
      isDeficit
    };
  }

  function computeProgramBucket(bucket, formulaMode, roundingRule) {
    const sumRows = (rows) => rows.reduce(
      (acc, r) => ({
        peserta: acc.peserta + num(r.peserta),
        directCost: acc.directCost + num(r.directCost),
        omzet: acc.omzet + r.omzet,
        ppn: acc.ppn + r.ppn,
        honor: acc.honor + r.honor,
        honorPph21: acc.honorPph21 + r.honorPph21,
        netto: acc.netto + r.netto,
        ui: acc.ui + r.ui,
        creator: acc.creator + r.creator,
        pph21: acc.pph21 + r.pph21,
        creatorNet: acc.creatorNet + r.creatorNet,
        fs: acc.fs + r.fs
      }),
      { peserta: 0, directCost: 0, omzet: 0, ppn: 0, honor: 0, honorPph21: 0, netto: 0, ui: 0, creator: 0, pph21: 0, creatorNet: 0, fs: 0 }
    );

    const rawCourses = Array.isArray(bucket.courses)
      ? bucket.courses
      : [
          ...(Array.isArray(bucket.pauiCourses) ? bucket.pauiCourses.map(c => ({ ...c, funding: 'paui' })) : []),
          ...(Array.isArray(bucket.fsCourses) ? bucket.fsCourses.map(c => ({ ...c, funding: 'fs' })) : [])
        ];

    const allCourses = rawCourses.map((c, idx) => {
      const funding = c.funding === 'fs' ? 'fs' : 'paui';
      const split = bucket.splits[funding] || bucket.splits.paui;
      return { ...computeSingleCourse(c, split, roundingRule), no: idx + 1, funding, split };
    });

    const pauiRows = allCourses.filter(r => r.funding === 'paui');
    const fsRows = allCourses.filter(r => r.funding === 'fs');
    const paui = { rows: pauiRows, totals: sumRows(pauiRows) };
    const fs = { rows: fsRows, totals: sumRows(fsRows) };
    const totals = sumRows(allCourses);

    const positiveHonorAll = allCourses.filter(r => r.honor > 0).reduce((s, r) => s + r.honor, 0);
    let rekapHonor;
    if (formulaMode === 'excel') {
      const pauiRerunPos = paui.rows.filter(r => r.group === 'Rerun' && r.honor > 0).reduce((s, r) => s + r.honor, 0);
      const fsPos = fs.rows.filter(r => r.honor > 0).reduce((s, r) => s + r.honor, 0);
      const k16Pos = paui.totals.honor > 0 ? paui.totals.honor : 0;
      rekapHonor = paui.totals.honor + (pauiRerunPos + k16Pos + fsPos);
    } else {
      rekapHonor = positiveHonorAll;
    }

    const rekapHonorPph21 = totals.honorPph21;
    const rekapUI = totals.ui;
    const rekapCreator = totals.creator;
    const rekapPph21 = totals.pph21;
    const rekapCreatorNet = totals.creatorNet;
    const rekapFS = totals.fs;
    const rekapTotal = rekapHonor + rekapUI + rekapCreator + rekapFS;
    const rekapPayable = rekapTotal - rekapUI;
    const rekapCreatorPlusFS = rekapCreator + rekapFS;
    const deficitCount = allCourses.filter(r => r.isDeficit).length;

    return {
      rows: allCourses,
      totals,
      paui,
      fs,
      totalOmzet: totals.omzet,
      totalDirectCost: totals.directCost,
      totalNetto: totals.netto,
      totalPeserta: totals.peserta,
      totalCourses: allCourses.length,
      rekap: {
        honor: rekapHonor,
        honorPph21: rekapHonorPph21,
        positiveHonorAll,
        ui: rekapUI,
        creator: rekapCreator,
        pph21: rekapPph21,
        creatorNet: rekapCreatorNet,
        fs: rekapFS,
        total: rekapTotal,
        payable: rekapPayable,
        creatorPlusFS: rekapCreatorPlusFS,
        deficitCount
      }
    };
  }

  function computeNdpBucket(bucket, roundingRule) {
    const rawPackages = Array.isArray(bucket.packages) ? bucket.packages : [];
    const sumRows = (rows) => rows.reduce(
      (acc, r) => ({
        peserta: 0,
        directCost: acc.directCost + num(r.directCost),
        omzet: acc.omzet + r.omzet,
        ppn: acc.ppn + r.ppn,
        baseHonor: acc.baseHonor + r.baseHonor,
        honor: acc.honor + r.honor,
        honorPph21: acc.honorPph21 + r.honorPph21,
        netto: acc.netto + r.netto,
        ui: acc.ui + r.ui,
        creator: acc.creator + r.creator,
        pph21: acc.pph21 + r.pph21,
        creatorNet: acc.creatorNet + r.creatorNet,
        fs: acc.fs + r.fs
      }),
      { peserta: 0, directCost: 0, omzet: 0, ppn: 0, baseHonor: 0, honor: 0, honorPph21: 0, netto: 0, ui: 0, creator: 0, pph21: 0, creatorNet: 0, fs: 0 }
    );

    const packages = rawPackages.map((pkg, pkgIdx) => {
      const peserta = Math.max(0, num(pkg.peserta));
      const proposedPrice = Math.max(0, num(pkg.proposedPrice));
      const ppnPackage = Math.round(proposedPrice * 0.11);
      const rawCoursePrice = proposedPrice + ppnPackage;
      const hargaPaket = roundCoursePrice(rawCoursePrice, roundingRule);
      const omzetPackage = peserta * hargaPaket;
      const coursesRaw = Array.isArray(pkg.courses) ? pkg.courses : [];
      const n = coursesRaw.length;
      const totalDuration = coursesRaw.reduce((s, c) => s + Math.max(0, num(c.duration)), 0);
      const allocMode = pkg.allocationMode === 'equal' ? 'equal' : 'duration';

      const rows = coursesRaw.map((c, cIdx) => {
        const scheme = COURSE_SCHEMES[c.scheme] || COURSE_SCHEMES.kredit_il;
        const funding = c.funding === 'fs' ? 'fs' : 'paui';
        const split = bucket.splits[funding] || bucket.splits.paui;
        const tarif = Math.max(0, num(c.tarif));
        const duration = Math.max(0, num(c.duration));
        const directCost = Math.max(0, num(c.directCost));
        const share = n === 0 ? 0 : (allocMode === 'equal' || totalDuration <= 0 ? (1 / n) : (duration / totalDuration));

        const omzet = omzetPackage * share;
        const ppn = ppnPackage * share;
        const baseHonor = tarif * duration;
        const honor = omzet < baseHonor ? -baseHonor : baseHonor;
        const honorPph21Rate = c.honorPph21Rate !== undefined && c.honorPph21Rate !== null ? num(c.honorPph21Rate) : 5;
        const honorPph21 = honor > 0 ? honor * (honorPph21Rate / 100) : 0;
        const netto = honor < 0 ? (omzet - directCost - ppn) : (omzet - directCost - ppn - honor);

        const ui = netto * (num(split.ui) / 100);
        const creator = netto * (num(split.creator) / 100);
        const pph21Rate = c.pph21Rate !== undefined && c.pph21Rate !== null ? num(c.pph21Rate) : 5;
        const pph21 = creator * (pph21Rate / 100);
        const creatorNet = creator - pph21;
        const fs = netto * (num(split.fs) / 100);
        const isDeficit = honor < 0 || netto < 0;

        return {
          ...c,
          no: cIdx + 1,
          packageId: pkg.id,
          packageName: pkg.name,
          funding,
          split,
          schemeMeta: scheme,
          peserta,
          proposedPrice,
          hargaCourse: hargaPaket,
          share,
          omzet,
          ppn,
          directCost,
          baseHonor,
          honor,
          honorPph21Rate,
          honorPph21,
          netto,
          ui,
          creator,
          pph21Rate,
          pph21,
          creatorNet,
          fs,
          isDeficit
        };
      });

      const totals = sumRows(rows);
      totals.peserta = peserta;
      const pauiRows = rows.filter(r => r.funding === 'paui');
      const fsRows = rows.filter(r => r.funding === 'fs');
      const subPaui = { count: pauiRows.length, ...sumRows(pauiRows) };
      const subFs = { count: fsRows.length, ...sumRows(fsRows) };
      const bepPeserta = hargaPaket > 0 ? Math.ceil((totals.directCost + ppnPackage + totals.baseHonor) / hargaPaket) : 0;

      return {
        ...pkg,
        pkgIdx,
        peserta,
        proposedPrice,
        ppnPackage,
        rawCoursePrice,
        hargaPaket,
        omzetPackage,
        allocationMode: allocMode,
        bepPeserta,
        rows,
        totals,
        subPaui,
        subFs
      };
    });

    const allRows = packages.flatMap(p => p.rows);
    const allPauiRows = allRows.filter(r => r.funding === 'paui');
    const allFsRows = allRows.filter(r => r.funding === 'fs');
    const pauiTotals = sumRows(allPauiRows);
    const fsTotals = sumRows(allFsRows);

    const totalPeserta = packages.reduce((s, p) => s + p.peserta, 0);
    const totalOmzet = packages.reduce((s, p) => s + p.omzetPackage, 0);
    const totalDirectCost = allRows.reduce((s, r) => s + r.directCost, 0);
    const totalNetto = allRows.reduce((s, r) => s + r.netto, 0);

    const positiveHonorAll = allRows.filter(r => r.honor > 0).reduce((s, r) => s + r.honor, 0);
    const rekapHonor = positiveHonorAll;
    const rekapHonorPph21 = pauiTotals.honorPph21 + fsTotals.honorPph21;
    const rekapUI = pauiTotals.ui + fsTotals.ui;
    const rekapCreator = pauiTotals.creator + fsTotals.creator;
    const rekapPph21 = pauiTotals.pph21 + fsTotals.pph21;
    const rekapCreatorNet = pauiTotals.creatorNet + fsTotals.creatorNet;
    const rekapFS = pauiTotals.fs + fsTotals.fs;
    const rekapTotal = rekapHonor + rekapUI + rekapCreator + rekapFS;
    const rekapPayable = rekapTotal - rekapUI;
    const rekapCreatorPlusFS = rekapCreator + rekapFS;
    const deficitCount = allRows.filter(r => r.isDeficit).length;

    return {
      isPackageMode: true,
      packages,
      paui: { rows: allPauiRows, totals: pauiTotals },
      fs: { rows: allFsRows, totals: fsTotals },
      totalOmzet,
      totalDirectCost,
      totalNetto,
      totalPeserta,
      totalCourses: allRows.length,
      totalPackages: packages.length,
      rekap: {
        honor: rekapHonor,
        honorPph21: rekapHonorPph21,
        positiveHonorAll,
        ui: rekapUI,
        creator: rekapCreator,
        pph21: rekapPph21,
        creatorNet: rekapCreatorNet,
        fs: rekapFS,
        total: rekapTotal,
        payable: rekapPayable,
        creatorPlusFS: rekapCreatorPlusFS,
        deficitCount
      }
    };
  }

  function computeAll(st) {
    // --- SHEET 4: BIAYA USER ---
    const licenses = st.biayaUser.licenses.map(l => {
      const totalLicenses = num(l.paidCount) + num(l.freeCount);
      const pricePerLicense = totalLicenses > 0 ? num(l.totalPrice) / totalLicenses : 0;
      return { ...l, totalLicenses, pricePerLicense };
    });
    const totalLicensePerUser = licenses.reduce((s, x) => s + x.pricePerLicense, 0);

    const isps = st.biayaUser.isps.map(i => {
      const totalUsers = num(i.students) + num(i.staff);
      const costPerSso = totalUsers > 0 ? num(i.totalPrice) / totalUsers : 0;
      return { ...i, totalUsers, costPerSso };
    });
    const totalIspPerSso = isps.reduce((s, x) => s + x.costPerSso, 0);
    const totalCostPerSso = totalLicensePerUser + totalIspPerSso;

    const dppdStaff = Math.max(0, num(st.biayaUser.dppdStaff));
    const dppdItems = [
      ...licenses.map(l => ({ name: l.name, amount: dppdStaff * l.pricePerLicense })),
      { name: 'ISP (Gabungan)', amount: dppdStaff * totalIspPerSso }
    ];
    const totalDppdCost = dppdItems.reduce((s, x) => s + x.amount, 0);

    // --- SHEET 3: KEGIATAN OPERASIONAL ---
    const monthlyHours = Math.max(1, num(st.operasional.hoursPerDay) * num(st.operasional.daysPerMonth));
    const hourlyRate = num(st.operasional.salary) / monthlyHours;
    const opTotals = {};
    for (const [key, prog] of Object.entries(st.operasional.programs)) {
      const items = (prog.items || []).map(it => {
        const hasManual = it.manualCost !== null && it.manualCost !== undefined && it.manualCost !== '';
        const hasHours = it.hours !== null && it.hours !== undefined && it.hours !== '';
        const autoCost = hasHours ? num(it.hours) * hourlyRate : 0;
        const cost = hasManual ? num(it.manualCost) : autoCost;
        return { ...it, hasManual, hasHours, autoCost, cost };
      });
      const total = items.reduce((s, it) => s + it.cost, 0);
      opTotals[key] = { ...prog, items, total };
    }

    // --- SHEET 2: UNIT COST OOC ---
    const margins = st.unitCost.margins.map(m => num(m) / 100);
    const unitPrograms = st.unitCost.programs.map((p, idx) => {
      const years = Math.max(1, num(p.usefulYears));
      const contentCost = num(p.funding) / years;
      const licenseIspCost = totalCostPerSso;
      const bcdCost = p.opKey && p.opKey !== 'none' && opTotals[p.opKey] ? opTotals[p.opKey].total : 0;
      const totalDirectCost = contentCost + licenseIspCost + bcdCost;
      const costWithoutLicenseIsp = contentCost + bcdCost;
      const code = String.fromCharCode(65 + idx);
      return { ...p, code, contentCost, licenseIspCost, bcdCost, totalDirectCost, costWithoutLicenseIsp };
    });

    const unitProgramsWithPricing = unitPrograms.map(p => {
      const baseCostForPricing =
        st.formulaMode === 'excel' && p.id === 'preu2026' && unitPrograms[1]
          ? unitPrograms[1].totalDirectCost
          : p.totalDirectCost;

      const pricingRows = st.unitCost.scenarios.map(sc => {
        const peserta = Math.max(1, num(sc.peserta));
        const costPerPeserta = baseCostForPricing / peserta;
        const price0 = costPerPeserta * (1 + margins[0]);
        const price1 = costPerPeserta * (1 + margins[1]);
        const price2 =
          st.formulaMode === 'excel' && p.id === 'en'
            ? price0 * (1 + margins[2])
            : costPerPeserta * (1 + margins[2]);
        return { label: sc.label, peserta, costPerPeserta, prices: [price0, price1, price2] };
      });
      return { ...p, baseCostForPricing, pricingRows };
    });

    const customOpPresets = Object.entries(opTotals)
      .filter(([k]) => !['en', 'id2025', 'id2026'].includes(k))
      .map(([k, p]) => ({ id: `op_${k}`, label: `Direct Labor — ${p.name}`, value: Math.round(p.total) }));

    const customUcPresets = unitPrograms
      .filter(p => !['en', 'id2025', 'preu2026'].includes(p.id))
      .flatMap(p => ([
        { id: `uc_nolic_${p.id}`, label: `Unit Cost (Produksi + BCD) — ${p.name}`, value: Math.round(p.costWithoutLicenseIsp) },
        { id: `uc_full_${p.id}`, label: `Unit Cost Full (+Lisensi/ISP) — ${p.name}`, value: Math.round(p.totalDirectCost) }
      ]));

    const directCostPresets = [
      { id: 'custom', label: 'Manual / Custom (isi nominal sendiri)', value: null },
      { id: 'preu_paui', label: 'PREU PAUI (Produksi 5jt/3th + BCD 2026)', value: Math.round(unitPrograms[2] ? unitPrograms[2].costWithoutLicenseIsp : 2044167) },
      { id: 'bcd_2026', label: 'Direct Labor BCD 2026 / Pendanaan F/S', value: Math.round(opTotals.id2026 ? opTotals.id2026.total : 377500) },
      { id: 'bcd_2025', label: 'Direct Labor BCD 2025 (ID)', value: Math.round(opTotals.id2025 ? opTotals.id2025.total : 395167) },
      { id: 'bcd_en', label: 'Direct Labor BCD Bahasa Inggris', value: Math.round(opTotals.en ? opTotals.en.total : 487500) },
      ...customOpPresets,
      { id: 'uc_preu2026', label: 'Unit Cost Full PREU 2026 (+Lisensi/ISP)', value: Math.round(unitPrograms[2] ? unitPrograms[2].totalDirectCost : 3324281) },
      { id: 'uc_id2025', label: 'Unit Cost Full MOOCs ID 2025', value: Math.round(unitPrograms[1] ? unitPrograms[1].totalDirectCost : 7675281) },
      { id: 'uc_en', label: 'Unit Cost Full MOOCs Inggris', value: Math.round(unitPrograms[0] ? unitPrograms[0].totalDirectCost : 9100947) },
      ...customUcPresets
    ];

    // --- 3 PROGRAMS (PREU, NDP, OOC) ---
    const computedPrograms = {};
    PROGRAMS_META.forEach(pm => {
      computedPrograms[pm.id] = pm.id === 'NDP'
        ? computeNdpBucket(st.programs[pm.id], st.roundingRule)
        : computeProgramBucket(st.programs[pm.id], st.formulaMode, st.roundingRule);
    });

    const grandTotals = PROGRAMS_META.reduce(
      (acc, pm) => {
        const cp = computedPrograms[pm.id];
        return {
          courses: acc.courses + cp.totalCourses,
          peserta: acc.peserta + cp.totalPeserta,
          directCost: acc.directCost + cp.totalDirectCost,
          omzet: acc.omzet + cp.totalOmzet,
          netto: acc.netto + cp.totalNetto,
          honor: acc.honor + cp.rekap.honor,
          ui: acc.ui + cp.rekap.ui,
          creator: acc.creator + cp.rekap.creator,
          fs: acc.fs + cp.rekap.fs,
          payable: acc.payable + cp.rekap.payable
        };
      },
      { courses: 0, peserta: 0, directCost: 0, omzet: 0, netto: 0, honor: 0, ui: 0, creator: 0, fs: 0, payable: 0 }
    );

    return {
      biayaUser: { licenses, totalLicensePerUser, isps, totalIspPerSso, totalCostPerSso, dppdStaff, dppdItems, totalDppdCost },
      operasional: { monthlyHours, hourlyRate, programs: opTotals },
      unitCost: { programs: unitProgramsWithPricing, directCostPresets },
      programs: computedPrograms,
      grandTotals
    };
  }

  window.__PREU_ENGINE__ = { COURSE_SCHEMES, PROGRAMS_META, getDefaultState, computeAll, roundCoursePrice };

  // =========================================================================
  // FORMATTERS
  // =========================================================================
  const fmtInt = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });
  function rp(val) {
    const n = Number.isFinite(val) ? val : 0;
    const sign = n < 0 ? '-' : '';
    return `${sign}Rp ${fmtInt.format(Math.round(Math.abs(n)))}`;
  }

  function rpShort(val) {
    const n = Number.isFinite(val) ? val : 0;
    const sign = n < 0 ? '-' : '';
    const abs = Math.abs(n);
    if (abs >= 1e9) return `${sign}Rp ${(abs / 1e9).toFixed(2).replace('.', ',')} M`;
    if (abs >= 1e6) return `${sign}Rp ${(abs / 1e6).toFixed(1).replace('.', ',')} jt`;
    if (abs >= 1e3) return `${sign}Rp ${(abs / 1e3).toFixed(0)} rb`;
    return rp(n);
  }

  function esc(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function getActiveBucket() {
    return state.programs[state.activeProgram];
  }

  function getActiveMeta() {
    return PROGRAMS_META.find(p => p.id === state.activeProgram) || PROGRAMS_META[0];
  }

  // =========================================================================
  // PROGRAM SWITCHER & QUICK ADD FORM
  // =========================================================================
  function renderProgramSwitcher(calc) {
    document.getElementById('program-switcher').innerHTML = PROGRAMS_META.map(pm => {
      const cp = calc.programs[pm.id];
      const isActive = pm.id === state.activeProgram;
      return `
        <button type="button" class="program-card ${isActive ? 'active' : ''}" data-select-program="${pm.id}">
          <div class="program-card-top">
            <span class="program-code">${pm.code}</span>
            <span class="badge ${cp.totalCourses > 0 ? 'badge-ok' : 'badge-neutral'}">${cp.totalCourses} course</span>
          </div>
          <div class="program-name">${pm.fullName}</div>
          <div class="program-meta tabular">
            <span>Omzet: <strong class="mono">${rpShort(cp.totalOmzet)}</strong></span>
            <span>${fmtInt.format(cp.totalPeserta)} peserta</span>
          </div>
        </button>
      `;
    }).join('');

    const meta = getActiveMeta();
    document.querySelectorAll('[data-active-prog-code]').forEach(el => { el.textContent = meta.code; });
    document.querySelectorAll('[data-active-prog-name]').forEach(el => { el.textContent = meta.fullName; });
    document.getElementById('qa-program-label').textContent = meta.fullName;
  }

  function populateDirectCostPresets(calc) {
    const sel = document.getElementById('qa-direct-preset');
    const curVal = sel.value || 'custom';
    sel.innerHTML = calc.unitCost.directCostPresets.map(p => {
      const label = p.value === null ? p.label : `${p.label} (${rp(p.value)})`;
      return `<option value="${p.id}" data-amount="${p.value ?? ''}">${esc(label)}</option>`;
    }).join('');
    sel.value = curVal;
  }

  function updateQuickAddPreview() {
    const schemeKey = document.getElementById('qa-scheme').value;
    const scheme = COURSE_SCHEMES[schemeKey] || COURSE_SCHEMES.kredit_il;
    document.getElementById('qa-unit-label').textContent = scheme.unit;

    const funding = document.getElementById('qa-funding').value;
    const bucket = getActiveBucket();
    const split = bucket.splits[funding] || bucket.splits.paui;

    const previewRow = computeSingleCourse({
      scheme: schemeKey,
      tarif: scheme.defaultTarif,
      peserta: num(document.getElementById('qa-peserta').value),
      duration: num(document.getElementById('qa-duration').value),
      proposedPrice: num(document.getElementById('qa-proposed-price').value),
      directCost: num(document.getElementById('qa-direct-cost').value)
    }, split, state.roundingRule);

    document.getElementById('qa-prev-ppn').textContent = rp(previewRow.ppn);
    document.getElementById('qa-prev-course-price').textContent = rp(previewRow.hargaCourse);
    document.getElementById('qa-prev-omzet').textContent = rp(previewRow.omzet);
    const hEl = document.getElementById('qa-prev-honor');
    hEl.textContent = rp(previewRow.honor);
    hEl.className = previewRow.honor < 0 ? 'text-danger' : '';
    const nEl = document.getElementById('qa-prev-netto');
    nEl.textContent = rp(previewRow.netto);
    nEl.className = previewRow.netto < 0 ? 'text-danger' : '';
    document.getElementById('qa-prev-bep').textContent = `${previewRow.bepPeserta} peserta`;
  }

  // =========================================================================
  // CHARTS
  // =========================================================================
  function renderDistributionChart(progCalc) {
    const container = document.getElementById('chart-distribution');
    const r = progCalc.rekap;
    const items = [
      { label: 'Bagi Hasil UI', value: Math.max(0, r.ui), raw: r.ui, color: 'var(--chart-1)' },
      { label: 'Bagi Hasil Pencipta', value: Math.max(0, r.creator), raw: r.creator, color: 'var(--chart-2)' },
      { label: 'Bagi Hasil F/S', value: Math.max(0, r.fs), raw: r.fs, color: 'var(--chart-3)' },
      { label: 'Honor Dosen', value: Math.max(0, r.honor), raw: r.honor, color: 'var(--chart-4)' }
    ];
    const total = items.reduce((s, x) => s + x.value, 0);
    if (total <= 0) {
      container.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:12px;">Belum ada data transaksi pada program ${state.activeProgram}. Klik <strong>+ Hitung &amp; Tambah Course Baru</strong> untuk mulai menghitung.</div>`;
      return;
    }

    const segments = items.map(it => {
      const pct = (it.value / total) * 100;
      if (pct <= 0) return '';
      return `<div class="stack-bar-seg" style="width:${pct.toFixed(2)}%;background:${it.color}" title="${it.label}: ${rp(it.raw)} (${pct.toFixed(1)}%)"></div>`;
    }).join('');

    const legend = items.map(it => {
      const pct = ((it.value / total) * 100).toFixed(1);
      return `
        <div class="legend-row">
          <div class="legend-left"><span class="legend-dot" style="background:${it.color}"></span><span>${it.label}</span></div>
          <div class="legend-right mono">
            <strong style="color:var(--text-primary);">${rp(it.raw)}</strong>
            <span style="color:var(--text-muted);width:44px;text-align:right;">${pct}%</span>
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `<div class="stack-bar">${segments}</div><div class="legend-list">${legend}</div>`;
  }

  function renderCoursesChart(progCalc) {
    const container = document.getElementById('chart-courses');
    const all = [
      ...progCalc.paui.rows.map(r => ({ ...r, src: 'PAUI' })),
      ...progCalc.fs.rows.map(r => ({ ...r, src: 'F/S' }))
    ];
    if (!all.length) {
      container.innerHTML = `<div style="padding:20px;text-align:center;color:var(--text-muted);font-size:12px;">Belum ada course pada program ${state.activeProgram}.</div>`;
      return;
    }

    const maxAbs = Math.max(1, ...all.map(r => Math.abs(r.netto)));
    const rowH = 26;
    const labelW = 195;
    const barMaxW = 285;
    const valW = 92;
    const totalW = labelW + barMaxW + valW;
    const totalH = all.length * rowH + 6;

    const svgRows = all.map((r, idx) => {
      const y = idx * rowH + 3;
      const shortName = r.name.replace(/^Pre-University\s*\d*\s*/i, '');
      const label = shortName.length > 26 ? shortName.slice(0, 25) + '…' : shortName;
      const barW = Math.max(3, (Math.abs(r.netto) / maxAbs) * (barMaxW - 14));
      const color = r.isDeficit ? 'var(--danger)' : (r.src === 'PAUI' ? 'var(--chart-1)' : 'var(--chart-2)');
      return `
        <g>
          <text x="${labelW - 10}" y="${y + 15}" text-anchor="end" fill="var(--text-secondary)" font-size="12">${esc(label)}</text>
          <rect x="${labelW}" y="${y + 5}" width="${barMaxW - 14}" height="12" rx="4" fill="var(--bg-subtle)" />
          <rect x="${labelW}" y="${y + 5}" width="${barW.toFixed(1)}" height="12" rx="4" fill="${color}">
            <title>${esc(r.name)}: Netto ${rp(r.netto)} (BEP min ${r.bepPeserta} peserta)</title>
          </rect>
          <text x="${labelW + barMaxW - 4}" y="${y + 15}" text-anchor="start" fill="${r.isDeficit ? 'var(--danger)' : 'var(--text-primary)'}" font-size="12" font-family="var(--font-mono)" font-weight="600">${esc(rpShort(r.netto))}</text>
        </g>
      `;
    }).join('');

    container.innerHTML = `<svg viewBox="0 0 ${totalW} ${totalH}" style="width:100%;min-width:480px;height:auto;display:block;" role="img" aria-label="Grafik Netto per Course">${svgRows}</svg>`;
  }

  // =========================================================================
  // TAB 1: PROGRAM TABLES RENDERING
  // =========================================================================
  function matchesCourseFilter(row) {
    const q = (state.courseSearch || '').trim().toLowerCase();
    if (q && !row.name.toLowerCase().includes(q) && !String(row.lecturer || '').toLowerCase().includes(q) && !String(row.faculty || '').toLowerCase().includes(q)) return false;
    if (state.courseFilter === 'paui') return row.funding === 'paui';
    if (state.courseFilter === 'fs') return row.funding === 'fs';
    if (state.courseFilter === 'Baru') return row.group === 'Baru';
    if (state.courseFilter === 'Rerun') return row.group === 'Rerun';
    if (state.courseFilter === 'kredit') return row.schemeMeta.category === 'kredit';
    if (state.courseFilter === 'nonkredit') return row.schemeMeta.category === 'nonkredit';
    if (state.courseFilter === 'deficit') return row.isDeficit || row.peserta < row.bepPeserta;
    return true;
  }

  function renderBepBadge(r) {
    if (r.bepPeserta <= 0) return '<span class="badge badge-neutral">—</span>';
    if (r.peserta < r.bepPeserta) {
      return `<span class="badge badge-danger mono" title="Minimal ${r.bepPeserta} peserta untuk menutup direct cost, PPN &amp; honor">Min ${r.bepPeserta}</span>`;
    }
    return `<span class="badge badge-ok mono" title="Sudah melampaui titik impas (${r.bepPeserta} peserta)">≥ ${r.bepPeserta}</span>`;
  }

  function buildProgramRowsHTML(rows, bucket) {
    if (!rows.length) {
      return `<tr><td colspan="27" class="center text-muted" style="padding:22px;">Belum ada course untuk program <strong>${state.activeProgram}</strong>. Klik <strong>+ Tambah Baris</strong> atau <strong>+ Hitung &amp; Tambah Course Baru</strong> di atas.</td></tr>`;
    }

    const filtered = rows
      .map((r, originalIdx) => ({ r, originalIdx }))
      .filter(item => matchesCourseFilter(item.r));

    if (!filtered.length) {
      return `<tr><td colspan="27" class="center text-muted" style="padding:18px;">Tidak ada course yang cocok dengan filter pencarian.</td></tr>`;
    }

    const spP = bucket.splits.paui;
    const spF = bucket.splits.fs;
    let html = '';

    filtered.forEach(({ r, originalIdx }) => {
      const schemeOpts = Object.values(COURSE_SCHEMES).map(sc =>
        `<option value="${sc.code}" ${r.scheme === sc.code ? 'selected' : ''}>${sc.label}</option>`
      ).join('');

      const honorPphOpts = PPH21_RATES.map(rate =>
        `<option value="${rate}" ${num(r.honorPph21Rate) === rate ? 'selected' : ''}>${rate}%</option>`
      ).join('');

      const pphOpts = PPH21_RATES.map(rate =>
        `<option value="${rate}" ${num(r.pph21Rate) === rate ? 'selected' : ''}>${rate}%</option>`
      ).join('');

      const priceSub = r.hargaCourse !== r.rawCoursePrice
        ? `<span class="sub-val" title="Harga diajukan + PPN 11%">(${rp(r.rawCoursePrice)})</span>`
        : '';

      html += `
        <tr data-row-id="${r.id}">
          <td class="center text-muted mono">${r.no}</td>
          <td class="left">
            <input type="text" class="cell-input text w-name" value="${esc(r.name)}" title="${esc(r.name)}"
              data-action="course" data-idx="${originalIdx}" data-field="name" />
          </td>
          <td class="left">
            <input type="text" class="cell-input text w-lecturer" value="${esc(r.lecturer || '')}" title="${esc(r.lecturer || '')}" placeholder="Nama dosen..."
              aria-label="Nama Dosen" data-action="course" data-idx="${originalIdx}" data-field="lecturer" />
          </td>
          <td class="left">
            <input type="text" class="cell-input text w-fs" value="${esc(r.faculty || '')}" title="${esc(r.faculty || '')}" placeholder="F/S..."
              aria-label="Fakultas / Sekolah (F/S)" data-action="course" data-idx="${originalIdx}" data-field="faculty" />
          </td>
          <td class="left">
            <select class="cell-input text w-fund" aria-label="Sumber Pendanaan"
              data-action="course-funding" data-idx="${originalIdx}">
              <option value="paui" ${r.funding === 'paui' ? 'selected' : ''}>PAUI (${spP.ui}/${spP.creator}/${spP.fs})</option>
              <option value="fs" ${r.funding === 'fs' ? 'selected' : ''}>F/S (${spF.ui}/${spF.creator}/${spF.fs})</option>
            </select>
          </td>
          <td class="left">
            <select class="cell-input text w-scheme" style="cursor:pointer;"
              data-action="course-scheme" data-idx="${originalIdx}">
              ${schemeOpts}
            </select>
          </td>
          <td class="left">
            <select class="cell-input text w-tipe" style="cursor:pointer;"
              data-action="course-select" data-idx="${originalIdx}" data-field="group">
              <option value="Baru" ${r.group === 'Baru' ? 'selected' : ''}>Baru</option>
              <option value="Rerun" ${r.group === 'Rerun' ? 'selected' : ''}>Rerun</option>
            </select>
          </td>
          <td>
            <input type="number" step="1000" min="0" class="cell-input w-money" value="${r.tarif}"
              data-action="course" data-idx="${originalIdx}" data-field="tarif"
              data-tarif-input="${r.id}" />
          </td>
          <td>
            <div style="display:flex;align-items:center;gap:4px;">
              <input type="number" step="1" min="0" class="cell-input w-sm" value="${r.duration}"
                data-action="course" data-idx="${originalIdx}" data-field="duration" />
              <span class="text-muted" style="font-size:11px;min-width:24px;text-align:left;" data-cell="${r.id}-unit">${r.schemeMeta.unit}</span>
            </div>
          </td>
          <td>
            <input type="number" step="1" min="0" class="cell-input w-sm" value="${r.peserta}"
              data-action="course" data-idx="${originalIdx}" data-field="peserta" />
          </td>
          <td>
            <input type="number" step="10000" min="0" class="cell-input w-money" value="${r.proposedPrice}"
              data-action="course" data-idx="${originalIdx}" data-field="proposedPrice" />
          </td>
          <td class="mono" style="font-weight:600;" data-cell="${r.id}-hargaCourse">${rp(r.hargaCourse)}${priceSub}</td>
          <td class="mono" data-cell="${r.id}-omzet">${rp(r.omzet)}</td>
          <td class="mono text-muted" data-cell="${r.id}-ppn">${rp(r.ppn)}</td>
          <td>
            <input type="number" step="10000" min="0" class="cell-input w-money-lg" value="${Math.round(r.directCost)}"
              data-action="course" data-idx="${originalIdx}" data-field="directCost"
              data-dc-input="${r.id}" />
          </td>
          <td class="mono ${r.honor < 0 ? 'text-danger' : ''}" data-cell="${r.id}-honor">${rp(r.honor)}</td>
          <td class="center">
            <select class="cell-input w-pph" aria-label="Tarif PPh 21 Honor Dosen"
              data-action="course-honor-pph21" data-idx="${originalIdx}">
              ${honorPphOpts}
            </select>
          </td>
          <td class="mono" data-cell="${r.id}-honorPph21">${rp(r.honorPph21)}</td>
          <td class="mono ${r.netto < 0 ? 'text-danger' : ''}" style="font-weight:600;" data-cell="${r.id}-netto">${rp(r.netto)}</td>
          <td class="center" data-cell="${r.id}-bep">${renderBepBadge(r)}</td>
          <td class="mono" title="UI ${r.split.ui}%" data-cell="${r.id}-ui">${rp(r.ui)}</td>
          <td class="mono" title="Pencipta ${r.split.creator}%" data-cell="${r.id}-creator">${rp(r.creator)}</td>
          <td class="center">
            <select class="cell-input w-pph" aria-label="Tarif PPh 21 Pencipta"
              data-action="course-pph21" data-idx="${originalIdx}">
              ${pphOpts}
            </select>
          </td>
          <td class="mono" data-cell="${r.id}-pph21">${rp(r.pph21)}</td>
          <td class="mono" style="font-weight:600;" data-cell="${r.id}-creatorNet">${rp(r.creatorNet)}</td>
          <td class="mono" title="F/S ${r.split.fs}%" data-cell="${r.id}-fs">${rp(r.fs)}</td>
          <td class="center no-print">
            <button type="button" class="row-del-btn" title="Hapus course" data-delete-course="${originalIdx}">✕</button>
          </td>
        </tr>
      `;
    });
    return html;
  }

  function renderProgramFoot(progCalc) {
    const totals = progCalc.totals;
    const foot = document.getElementById('tfoot-courses');
    if (!foot) return;
    foot.innerHTML = `
      <tr>
        <td colspan="9" class="left">Total (${state.activeProgram} — ${progCalc.totalCourses} course)</td>
        <td class="mono">${fmtInt.format(totals.peserta)}</td>
        <td colspan="2"></td>
        <td class="mono">${rp(totals.omzet)}</td>
        <td class="mono text-muted">${rp(totals.ppn)}</td>
        <td class="mono">${rp(totals.directCost)}</td>
        <td class="mono ${totals.honor < 0 ? 'text-danger' : ''}">${rp(totals.honor)}</td>
        <td></td>
        <td class="mono">${rp(totals.honorPph21)}</td>
        <td class="mono ${totals.netto < 0 ? 'text-danger' : ''}">${rp(totals.netto)}</td>
        <td></td>
        <td class="mono">${rp(totals.ui)}</td>
        <td class="mono">${rp(totals.creator)}</td>
        <td></td>
        <td class="mono">${rp(totals.pph21)}</td>
        <td class="mono">${rp(totals.creatorNet)}</td>
        <td class="mono">${rp(totals.fs)}</td>
        <td class="no-print"></td>
      </tr>
    `;
  }

  function renderStandardSubStrip(progCalc) {
    const el = document.getElementById('standard-sub-strip');
    if (!el) return;
    const p = progCalc.paui;
    const f = progCalc.fs;
    el.innerHTML = `
      <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
        <span><span class="badge badge-neutral">PAUI: ${p.rows.length} course</span> Direct Cost <strong class="mono">${rp(p.totals.directCost)}</strong> · Netto <strong class="mono">${rp(p.totals.netto)}</strong> · UI <strong class="mono">${rp(p.totals.ui)}</strong> · F/S <strong class="mono">${rp(p.totals.fs)}</strong></span>
        <span><span class="badge badge-ok">F/S: ${f.rows.length} course</span> Direct Cost <strong class="mono">${rp(f.totals.directCost)}</strong> · Netto <strong class="mono">${rp(f.totals.netto)}</strong> · UI <strong class="mono">${rp(f.totals.ui)}</strong> · F/S <strong class="mono">${rp(f.totals.fs)}</strong></span>
      </div>
      <div class="mono text-muted" style="font-size:11px;">Pendapatan Pencipta (perkiraan): <strong style="color:var(--success);">${rp(progCalc.rekap.creatorNet)}</strong></div>
    `;
  }

  function renderNdpBepBadge(pkg) {
    if (pkg.bepPeserta <= 0) return '<span class="badge badge-neutral">BEP: —</span>';
    if (pkg.peserta < pkg.bepPeserta) {
      return `<span class="badge badge-danger mono" title="Minimal ${pkg.bepPeserta} peserta paket untuk menutup direct cost, PPN &amp; honor">BEP Min ${pkg.bepPeserta} org</span>`;
    }
    return `<span class="badge badge-ok mono" title="Melampaui BEP paket (${pkg.bepPeserta} peserta)">BEP ≥ ${pkg.bepPeserta} org</span>`;
  }

  function renderNdpPackageFootHTML(pkg) {
    const t = pkg.totals;
    return `
      <tr>
        <td colspan="9" class="left">Total Paket — ${esc(pkg.name)} (${pkg.rows.length} course · ${fmtInt.format(pkg.peserta)} peserta)</td>
        <td class="mono">${pkg.rows.length ? '100%' : '0%'}</td>
        <td class="mono">${rp(t.omzet)}</td>
        <td class="mono text-muted">${rp(t.ppn)}</td>
        <td class="mono">${rp(t.directCost)}</td>
        <td class="mono ${t.honor < 0 ? 'text-danger' : ''}">${rp(t.honor)}</td>
        <td></td>
        <td class="mono">${rp(t.honorPph21)}</td>
        <td class="mono ${t.netto < 0 ? 'text-danger' : ''}">${rp(t.netto)}</td>
        <td class="mono">${rp(t.ui)}</td>
        <td class="mono">${rp(t.creator)}</td>
        <td></td>
        <td class="mono">${rp(t.pph21)}</td>
        <td class="mono">${rp(t.creatorNet)}</td>
        <td class="mono">${rp(t.fs)}</td>
        <td class="no-print"></td>
      </tr>
    `;
  }

  function renderNdpSubStripHTML(pkg) {
    const p = pkg.subPaui;
    const f = pkg.subFs;
    return `
      <div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
        <span><span class="badge badge-neutral">PAUI: ${p.count} course</span> Direct Cost <strong class="mono">${rp(p.directCost)}</strong> · Netto <strong class="mono">${rp(p.netto)}</strong> · UI <strong class="mono">${rp(p.ui)}</strong> · F/S <strong class="mono">${rp(p.fs)}</strong></span>
        <span><span class="badge badge-ok">F/S: ${f.count} course</span> Direct Cost <strong class="mono">${rp(f.directCost)}</strong> · Netto <strong class="mono">${rp(f.netto)}</strong> · UI <strong class="mono">${rp(f.ui)}</strong> · F/S <strong class="mono">${rp(f.fs)}</strong></span>
      </div>
      <div class="mono text-muted" style="font-size:11px;">Pendapatan Pencipta (perkiraan): <strong style="color:var(--success);">${rp(pkg.totals.creatorNet)}</strong></div>
    `;
  }

  function renderNdpPackages(calc) {
    const ndpCalc = calc.programs.NDP;
    const bucket = state.programs.NDP;
    const container = document.getElementById('ndp-packages-container');
    if (!container) return;

    document.getElementById('ndp-split-paui-ui').value = bucket.splits.paui.ui;
    document.getElementById('ndp-split-paui-creator').value = bucket.splits.paui.creator;
    document.getElementById('ndp-split-paui-fs').value = bucket.splits.paui.fs;
    document.getElementById('ndp-split-fs-ui').value = bucket.splits.fs.ui;
    document.getElementById('ndp-split-fs-creator').value = bucket.splits.fs.creator;
    document.getElementById('ndp-split-fs-fs').value = bucket.splits.fs.fs;

    if (!ndpCalc.packages.length) {
      container.innerHTML = `<div class="card card-pad center text-muted">Belum ada paket NDP. Klik <strong>+ Paket NDP Baru</strong> di atas untuk membuat paket perhitungan NDP.</div>`;
      return;
    }

    container.innerHTML = ndpCalc.packages.map((pkg, pkgIdx) => {
      const canDeletePkg = ndpCalc.packages.length > 1;
      const rowsHTML = pkg.rows.map((r, cIdx) => {
        const schemeOpts = Object.values(COURSE_SCHEMES).map(sc =>
          `<option value="${sc.code}" ${r.scheme === sc.code ? 'selected' : ''}>${sc.label}</option>`
        ).join('');
        const honorPphOpts = PPH21_RATES.map(rate =>
          `<option value="${rate}" ${num(r.honorPph21Rate) === rate ? 'selected' : ''}>${rate}%</option>`
        ).join('');
        const pphOpts = PPH21_RATES.map(rate =>
          `<option value="${rate}" ${num(r.pph21Rate) === rate ? 'selected' : ''}>${rate}%</option>`
        ).join('');
        const sp = r.split;
        const pctShare = (r.share * 100).toFixed(1).replace(/\.0$/, '') + '%';
        return `
          <tr>
            <td class="center text-muted mono">${cIdx + 1}</td>
            <td class="left">
              <input type="text" class="cell-input text w-name" value="${esc(r.name)}" title="${esc(r.name)}"
                data-action="ndp-course" data-pkg="${pkgIdx}" data-idx="${cIdx}" data-field="name" />
            </td>
            <td class="left">
              <input type="text" class="cell-input text w-lecturer" value="${esc(r.lecturer || '')}" title="${esc(r.lecturer || '')}" placeholder="Nama dosen..."
                aria-label="Nama Dosen" data-action="ndp-course" data-pkg="${pkgIdx}" data-idx="${cIdx}" data-field="lecturer" />
            </td>
            <td class="left">
              <input type="text" class="cell-input text w-fs" value="${esc(r.faculty || '')}" title="${esc(r.faculty || '')}" placeholder="F/S..."
                aria-label="Fakultas / Sekolah (F/S)" data-action="ndp-course" data-pkg="${pkgIdx}" data-idx="${cIdx}" data-field="faculty" />
            </td>
            <td class="left">
              <select class="cell-input text w-fund" aria-label="Sumber Pendanaan"
                data-action="ndp-course-funding" data-pkg="${pkgIdx}" data-idx="${cIdx}">
                <option value="paui" ${r.funding === 'paui' ? 'selected' : ''}>PAUI (${bucket.splits.paui.ui}/${bucket.splits.paui.creator}/${bucket.splits.paui.fs})</option>
                <option value="fs" ${r.funding === 'fs' ? 'selected' : ''}>F/S (${bucket.splits.fs.ui}/${bucket.splits.fs.creator}/${bucket.splits.fs.fs})</option>
              </select>
            </td>
            <td class="left">
              <select class="cell-input text w-scheme" style="cursor:pointer;"
                data-action="ndp-course-scheme" data-pkg="${pkgIdx}" data-idx="${cIdx}">
                ${schemeOpts}
              </select>
            </td>
            <td class="left">
              <select class="cell-input text w-tipe" style="cursor:pointer;"
                data-action="ndp-course-status" data-pkg="${pkgIdx}" data-idx="${cIdx}">
                <option value="Baru" ${r.group === 'Baru' ? 'selected' : ''}>Baru</option>
                <option value="Rerun" ${r.group === 'Rerun' ? 'selected' : ''}>Rerun</option>
              </select>
            </td>
            <td>
              <input type="number" step="1000" min="0" class="cell-input w-money" value="${r.tarif}"
                data-action="ndp-course" data-pkg="${pkgIdx}" data-idx="${cIdx}" data-field="tarif"
                data-ndp-tarif="${pkg.id}-${r.id}" />
            </td>
            <td>
              <div style="display:flex;align-items:center;gap:4px;">
                <input type="number" step="1" min="0" class="cell-input w-sm" value="${r.duration}"
                  data-action="ndp-course" data-pkg="${pkgIdx}" data-idx="${cIdx}" data-field="duration" />
                <span class="text-muted" style="font-size:11px;min-width:24px;text-align:left;" data-ndp-cell="${r.id}-unit">${r.schemeMeta.unit}</span>
              </div>
            </td>
            <td class="mono text-muted" data-ndp-cell="${r.id}-share">${pctShare}</td>
            <td class="mono" data-ndp-cell="${r.id}-omzet">${rp(r.omzet)}</td>
            <td class="mono text-muted" data-ndp-cell="${r.id}-ppn">${rp(r.ppn)}</td>
            <td>
              <input type="number" step="10000" min="0" class="cell-input w-money-lg" value="${Math.round(r.directCost)}"
                data-action="ndp-course" data-pkg="${pkgIdx}" data-idx="${cIdx}" data-field="directCost"
                data-ndp-dc="${pkg.id}-${r.id}" />
            </td>
            <td class="mono ${r.honor < 0 ? 'text-danger' : ''}" data-ndp-cell="${r.id}-honor">${rp(r.honor)}</td>
            <td class="center">
              <select class="cell-input w-pph" aria-label="Tarif PPh 21 Honor Dosen"
                data-action="ndp-course-honor-pph21" data-pkg="${pkgIdx}" data-idx="${cIdx}">
                ${honorPphOpts}
              </select>
            </td>
            <td class="mono" data-ndp-cell="${r.id}-honorPph21">${rp(r.honorPph21)}</td>
            <td class="mono ${r.netto < 0 ? 'text-danger' : ''}" style="font-weight:600;" data-ndp-cell="${r.id}-netto">${rp(r.netto)}</td>
            <td class="mono" title="UI ${sp.ui}%" data-ndp-cell="${r.id}-ui">${rp(r.ui)}</td>
            <td class="mono" title="Pencipta ${sp.creator}%" data-ndp-cell="${r.id}-creator">${rp(r.creator)}</td>
            <td class="center">
              <select class="cell-input w-pph" aria-label="Tarif PPh 21 Pencipta"
                data-action="ndp-course-pph21" data-pkg="${pkgIdx}" data-idx="${cIdx}">
                ${pphOpts}
              </select>
            </td>
            <td class="mono" data-ndp-cell="${r.id}-pph21">${rp(r.pph21)}</td>
            <td class="mono" style="font-weight:600;" data-ndp-cell="${r.id}-creatorNet">${rp(r.creatorNet)}</td>
            <td class="mono" title="F/S ${sp.fs}%" data-ndp-cell="${r.id}-fs">${rp(r.fs)}</td>
            <td class="center no-print">
              <button type="button" class="row-del-btn" title="Hapus course dari paket" data-delete-ndp-course="${pkgIdx}:${cIdx}">✕</button>
            </td>
          </tr>
        `;
      }).join('');

      return `
        <div class="card" style="overflow:hidden;">
          <div class="card-header" style="gap:10px;">
            <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:240px;">
              <span class="badge badge-neutral mono">Paket ${pkgIdx + 1}</span>
              <input type="text" value="${esc(pkg.name)}" data-action="ndp-pkg" data-pkg="${pkgIdx}" data-field="name" data-ndp-pkg-title="${pkg.id}" class="op-title-input" aria-label="Nama paket NDP" />
            </div>
            <div class="toolbar-group">
              <span data-ndp-pkg="${pkg.id}-bep">${renderNdpBepBadge(pkg)}</span>
              <button type="button" class="btn btn-primary no-print" data-add-ndp-course="${pkgIdx}">+ Tambah Course</button>
              ${canDeletePkg ? `<button type="button" class="row-del-btn no-print" title="Hapus paket NDP ini" data-delete-ndp-package="${pkgIdx}">✕</button>` : ''}
            </div>
          </div>
          <div class="ndp-param-bar">
            <div class="split-box">
              <label><strong>Peserta Paket (1 kesatuan):</strong>
                <input type="number" step="1" min="0" value="${pkg.peserta}" data-action="ndp-pkg" data-pkg="${pkgIdx}" data-field="peserta" class="inline-num" /> org
              </label>
              <label><strong>Harga Diajukan Paket Rp</strong>
                <input type="number" step="50000" min="0" value="${pkg.proposedPrice}" data-action="ndp-pkg" data-pkg="${pkgIdx}" data-field="proposedPrice" class="inline-num wide" />
              </label>
              <label><strong>Alokasi ke Course:</strong>
                <select data-action="ndp-pkg-alloc" data-pkg="${pkgIdx}" class="select-compact" style="padding:3px 7px;">
                  <option value="duration" ${pkg.allocationMode === 'duration' ? 'selected' : ''}>Proporsional Lama (SKS/Jam)</option>
                  <option value="equal" ${pkg.allocationMode === 'equal' ? 'selected' : ''}>Sama Rata per Course (1/${Math.max(1, pkg.rows.length)})</option>
                </select>
              </label>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-left:auto;">
              <div class="ndp-metric-pill"><span>PPN 11% Paket</span><strong data-ndp-pkg="${pkg.id}-ppn">${rp(pkg.ppnPackage)}</strong></div>
              <div class="ndp-metric-pill"><span>Harga Paket (Bulat)</span><strong data-ndp-pkg="${pkg.id}-price">${rp(pkg.hargaPaket)}</strong></div>
              <div class="ndp-metric-pill"><span>Total Omzet Paket</span><strong class="text-brand" data-ndp-pkg="${pkg.id}-omzet">${rp(pkg.omzetPackage)}</strong></div>
            </div>
          </div>
          <div class="table-wrap">
            <table class="fin-table wide">
              <thead>
                <tr>
                  <th class="center" style="width:40px;">No</th>
                  <th class="left" style="min-width:220px;">Nama Course dalam Paket NDP</th>
                  <th class="left" style="min-width:175px;">Nama Dosen</th>
                  <th class="left" style="width:116px;">F/S</th>
                  <th class="left" style="width:162px;">Pendanaan</th>
                  <th class="left" style="width:170px;">Jenis &amp; Skema Tarif</th>
                  <th class="left" style="width:82px;">Status</th>
                  <th style="width:98px;">Tarif Honor</th>
                  <th style="width:90px;">Lama</th>
                  <th style="width:70px;">Porsi</th>
                  <th style="width:120px;">Alokasi Omzet</th>
                  <th style="width:96px;">Alokasi PPN</th>
                  <th style="width:120px;">Direct Cost (Rp)</th>
                  <th style="width:112px;">Honor Dosen</th>
                  <th class="center" style="width:76px;">Tarif PPh 21</th>
                  <th style="width:124px;">PPh 21 (perkiraan)</th>
                  <th style="width:120px;">Netto</th>
                  <th style="width:112px;">UI</th>
                  <th style="width:136px;">Pencipta<span class="th-sub">*belum dikurangi PPh 21</span></th>
                  <th class="center" style="width:76px;">Tarif PPh 21</th>
                  <th style="width:124px;">PPh 21 (perkiraan)</th>
                  <th style="width:154px;">Pendapatan Pencipta<span class="th-sub">(perkiraan)</span></th>
                  <th style="width:104px;">F/S</th>
                  <th class="center no-print" style="width:36px;"></th>
                </tr>
              </thead>
              <tbody>${rowsHTML || `<tr><td colspan="24" class="center text-muted" style="padding:18px;">Belum ada course di paket ini. Klik <strong>+ Tambah Course</strong>.</td></tr>`}</tbody>
              <tfoot data-ndp-pkg-foot="${pkg.id}">${renderNdpPackageFootHTML(pkg)}</tfoot>
            </table>
          </div>
          <div class="ndp-sub-strip" data-ndp-pkg-sub="${pkg.id}">${renderNdpSubStripHTML(pkg)}</div>
        </div>
      `;
    }).join('');
  }

  function updateNdpComputedCells(calc) {
    const ndpCalc = calc.programs.NDP;
    const bucket = state.programs.NDP;
    ['paui', 'fs'].forEach(k => {
      const sp = bucket.splits[k];
      const sum = num(sp.ui) + num(sp.creator) + num(sp.fs);
      const sumEl = document.getElementById(`ndp-split-${k}-sum`);
      if (sumEl) {
        sumEl.textContent = `= ${sum}%`;
        sumEl.style.color = Math.abs(sum - 100) < 0.001 ? 'var(--success)' : 'var(--danger)';
      }
    });

    ndpCalc.packages.forEach(pkg => {
      const setPkg = (k, v) => {
        const el = document.querySelector(`[data-ndp-pkg="${pkg.id}-${k}"]`);
        if (el) el.textContent = v;
      };
      setPkg('ppn', rp(pkg.ppnPackage));
      setPkg('price', rp(pkg.hargaPaket));
      setPkg('omzet', rp(pkg.omzetPackage));
      const bepEl = document.querySelector(`[data-ndp-pkg="${pkg.id}-bep"]`);
      if (bepEl) bepEl.innerHTML = renderNdpBepBadge(pkg);

      pkg.rows.forEach(r => {
        const set = (s, val, err) => {
          const el = document.querySelector(`[data-ndp-cell="${r.id}-${s}"]`);
          if (!el) return;
          el.textContent = val;
          if (err !== undefined) el.classList.toggle('text-danger', err);
        };
        set('unit', r.schemeMeta.unit);
        set('share', (r.share * 100).toFixed(1).replace(/\.0$/, '') + '%');
        set('omzet', rp(r.omzet));
        set('ppn', rp(r.ppn));
        set('honor', rp(r.honor), r.honor < 0);
        set('honorPph21', rp(r.honorPph21));
        set('netto', rp(r.netto), r.netto < 0);
        set('ui', rp(r.ui));
        set('creator', rp(r.creator));
        set('pph21', rp(r.pph21));
        set('creatorNet', rp(r.creatorNet));
        set('fs', rp(r.fs));
      });

      const foot = document.querySelector(`[data-ndp-pkg-foot="${pkg.id}"]`);
      if (foot) foot.innerHTML = renderNdpPackageFootHTML(pkg);
      const sub = document.querySelector(`[data-ndp-pkg-sub="${pkg.id}"]`);
      if (sub) sub.innerHTML = renderNdpSubStripHTML(pkg);
    });
  }

  function updateProgramComputedCells(calc) {
    const progCalc = calc.programs[state.activeProgram];
    const bucket = getActiveBucket();
    const isNdp = state.activeProgram === 'NDP';

    renderProgramSwitcher(calc);

    document.getElementById('kpi-omzet').textContent = rp(progCalc.totalOmzet);
    document.getElementById('kpi-omzet-sub').textContent = isNdp
      ? `${fmtInt.format(progCalc.totalPeserta)} peserta paket · ${progCalc.totalCourses} course (${progCalc.totalPackages} paket NDP)`
      : `${fmtInt.format(progCalc.totalPeserta)} peserta · ${progCalc.totalCourses} course`;
    document.getElementById('kpi-direct-cost').textContent = rp(progCalc.totalDirectCost);
    document.getElementById('kpi-netto-sub').textContent = `Total Netto: ${rp(progCalc.totalNetto)}`;
    document.getElementById('kpi-ui').textContent = rp(progCalc.rekap.ui);
    document.getElementById('kpi-payable').textContent = rp(progCalc.rekap.payable);
    document.getElementById('kpi-payable-sub').textContent = `Honor ${rpShort(progCalc.rekap.honor)} · Pencipta+F/S ${rpShort(progCalc.rekap.creatorPlusFS)}`;

    if (isNdp) {
      updateNdpComputedCells(calc);
    } else {
      ['paui', 'fs'].forEach(k => {
        const sp = bucket.splits[k];
        const sum = num(sp.ui) + num(sp.creator) + num(sp.fs);
        const sumEl = document.getElementById(`split-${k}-sum`);
        if (sumEl) {
          sumEl.textContent = `= ${sum}%`;
          sumEl.style.color = Math.abs(sum - 100) < 0.001 ? 'var(--success)' : 'var(--danger)';
        }
      });

      const spP = bucket.splits.paui;
      const spF = bucket.splits.fs;
      document.querySelectorAll('[data-action="course-funding"]').forEach(sel => {
        if (sel.options[0]) sel.options[0].textContent = `PAUI (${spP.ui}/${spP.creator}/${spP.fs})`;
        if (sel.options[1]) sel.options[1].textContent = `F/S (${spF.ui}/${spF.creator}/${spF.fs})`;
      });

      progCalc.rows.forEach(r => {
        const set = (s, val, err) => {
          const el = document.querySelector(`[data-cell="${r.id}-${s}"]`);
          if (!el) return;
          el.textContent = val;
          if (err !== undefined) el.classList.toggle('text-danger', err);
        };
        set('unit', r.schemeMeta.unit);
        set('ppn', rp(r.ppn));
        const hcEl = document.querySelector(`[data-cell="${r.id}-hargaCourse"]`);
        if (hcEl) {
          const sub = r.hargaCourse !== r.rawCoursePrice
            ? `<span class="sub-val" title="Harga diajukan + PPN 11%">(${rp(r.rawCoursePrice)})</span>`
            : '';
          hcEl.innerHTML = `${rp(r.hargaCourse)}${sub}`;
        }
        set('omzet', rp(r.omzet));
        set('honor', rp(r.honor), r.honor < 0);
        set('honorPph21', rp(r.honorPph21));
        set('netto', rp(r.netto), r.netto < 0);
        set('ui', rp(r.ui));
        set('creator', rp(r.creator));
        set('pph21', rp(r.pph21));
        set('creatorNet', rp(r.creatorNet));
        set('fs', rp(r.fs));
        const bepEl = document.querySelector(`[data-cell="${r.id}-bep"]`);
        if (bepEl) bepEl.innerHTML = renderBepBadge(r);
      });

      renderProgramFoot(progCalc);
      renderStandardSubStrip(progCalc);
    }

    const rk = progCalc.rekap;
    document.getElementById('rekap-honor').textContent = rp(rk.honor);
    document.getElementById('rekap-ui').textContent = rp(rk.ui);
    document.getElementById('rekap-creator').textContent = rp(rk.creator);
    document.getElementById('rekap-fs').textContent = rp(rk.fs);
    document.getElementById('rekap-total').textContent = rp(rk.total);
    document.getElementById('rekap-payable').textContent = rp(rk.payable);
    document.getElementById('rekap-creator-fs').textContent = rp(rk.creatorPlusFS);
    const honorPphEl = document.getElementById('rekap-honor-pph21');
    if (honorPphEl) honorPphEl.textContent = rp(rk.honorPph21);
    const pphEl = document.getElementById('rekap-pph21');
    if (pphEl) pphEl.textContent = rp(rk.pph21);
    const crNetEl = document.getElementById('rekap-creator-net');
    if (crNetEl) crNetEl.textContent = rp(rk.creatorNet);
    const defEl = document.getElementById('rekap-deficit-count');
    defEl.textContent = `${rk.deficitCount} course`;
    defEl.className = rk.deficitCount > 0 ? 'badge badge-danger' : 'badge badge-ok';

    document.getElementById('rekap-mode-note').textContent = isNdp
      ? 'Mode Paket NDP: Peserta & harga dihitung 1 kesatuan per paket NDP; omzet & PPN dialokasikan ke tiap course lalu bagi hasil mengikuti pendanaan masing-masing course (PAUI / F/S).'
      : (state.formulaMode === 'excel'
        ? 'Mode Excel Asli: Honor Dosen memakai rumus K16 + SUMIF(K10:K26, ">0") sesuai HITUNG_PREU.xlsx.'
        : 'Mode Terkoreksi: Honor Dosen menjumlahkan seluruh honor positif dari seluruh course PAUI & F/S tanpa penghitungan ganda.');

    renderDistributionChart(progCalc);
    renderCoursesChart(progCalc);
    updateQuickAddPreview();
  }

  function renderProgramFull(calc) {
    const bucket = getActiveBucket();
    const progCalc = calc.programs[state.activeProgram];
    const isNdp = state.activeProgram === 'NDP';

    populateDirectCostPresets(calc);
    document.getElementById('rounding-rule').value = state.roundingRule;
    document.getElementById('course-search').value = state.courseSearch || '';
    document.querySelectorAll('.filter-pill').forEach(b => {
      b.classList.toggle('active', b.dataset.filter === state.courseFilter);
    });

    const stdWrap = document.getElementById('standard-tables-wrap');
    const ndpWrap = document.getElementById('ndp-packages-wrap');
    const addBtn = document.getElementById('btn-toggle-add-form');
    const qaCard = document.getElementById('quick-add-card');
    if (stdWrap) stdWrap.style.display = isNdp ? 'none' : 'flex';
    if (ndpWrap) ndpWrap.style.display = isNdp ? 'flex' : 'none';
    if (addBtn) addBtn.style.display = isNdp ? 'none' : '';
    if (isNdp && qaCard) qaCard.style.display = 'none';

    if (isNdp) {
      renderNdpPackages(calc);
    } else {
      document.getElementById('split-paui-ui').value = bucket.splits.paui.ui;
      document.getElementById('split-paui-creator').value = bucket.splits.paui.creator;
      document.getElementById('split-paui-fs').value = bucket.splits.paui.fs;
      document.getElementById('split-fs-ui').value = bucket.splits.fs.ui;
      document.getElementById('split-fs-creator').value = bucket.splits.fs.creator;
      document.getElementById('split-fs-fs').value = bucket.splits.fs.fs;

      document.getElementById('tbody-courses').innerHTML = buildProgramRowsHTML(progCalc.rows, bucket);
    }
    updateProgramComputedCells(calc);
  }

  function renderSummaryAllModal(calc) {
    const gt = calc.grandTotals;
    const rows = PROGRAMS_META.map(pm => {
      const cp = calc.programs[pm.id];
      return `
        <tr>
          <td class="left"><strong>${pm.code}</strong> <span class="text-muted">— ${pm.fullName}</span></td>
          <td class="mono">${cp.totalCourses}</td>
          <td class="mono">${fmtInt.format(cp.totalPeserta)}</td>
          <td class="mono">${rp(cp.totalDirectCost)}</td>
          <td class="mono">${rp(cp.totalOmzet)}</td>
          <td class="mono">${rp(cp.rekap.honor)}</td>
          <td class="mono">${rp(cp.totalNetto)}</td>
          <td class="mono text-success">${rp(cp.rekap.ui)}</td>
          <td class="mono text-brand">${rp(cp.rekap.payable)}</td>
        </tr>
      `;
    }).join('');

    document.getElementById('summary-all-body').innerHTML = `
      <table class="fin-table medium">
        <thead>
          <tr>
            <th class="left">Program</th>
            <th>Course</th>
            <th>Peserta</th>
            <th>Direct Cost</th>
            <th>Omzet</th>
            <th>Honor Dosen</th>
            <th>Netto</th>
            <th>Bagi Hasil UI</th>
            <th>Perlu Dibayarkan</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
        <tfoot>
          <tr>
            <td class="left">TOTAL 3 PROGRAM</td>
            <td class="mono">${gt.courses}</td>
            <td class="mono">${fmtInt.format(gt.peserta)}</td>
            <td class="mono">${rp(gt.directCost)}</td>
            <td class="mono">${rp(gt.omzet)}</td>
            <td class="mono">${rp(gt.honor)}</td>
            <td class="mono">${rp(gt.netto)}</td>
            <td class="mono text-success">${rp(gt.ui)}</td>
            <td class="mono text-brand">${rp(gt.payable)}</td>
          </tr>
        </tfoot>
      </table>
    `;
  }

  // =========================================================================
  // TAB 2: UNIT COST OOC
  // =========================================================================
  function renderUnitCostSim(calc) {
    const peserta = Math.max(1, num(state.unitCost.simPeserta));
    document.getElementById('uc-sim-label').textContent = `${peserta} peserta`;
    const m = state.unitCost.margins;
    document.getElementById('uc-sim-cards').innerHTML = calc.unitCost.programs.map(p => {
      const cpp = p.baseCostForPricing / peserta;
      const p0 = cpp * (1 + num(m[0]) / 100);
      const p1 = cpp * (1 + num(m[1]) / 100);
      const p2 = state.formulaMode === 'excel' && p.id === 'en'
        ? p0 * (1 + num(m[2]) / 100)
        : cpp * (1 + num(m[2]) / 100);
      return `
        <div class="sim-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <strong style="font-size:12px;">${p.code}. ${esc(p.name)}</strong>
            <span class="mono text-muted" style="font-size:11px;">${rpShort(p.baseCostForPricing)}</span>
          </div>
          <table class="fin-table">
            <tbody>
              <tr><td class="left text-muted" style="padding:3px 0;border:none;">Cost / Peserta</td><td class="mono" style="padding:3px 0;border:none;font-weight:700;">${rp(cpp)}</td></tr>
              <tr><td class="left text-muted" style="padding:3px 0;border:none;">Harga (+${m[0]}%)</td><td class="mono" style="padding:3px 0;border:none;">${rp(p0)}</td></tr>
              <tr><td class="left text-muted" style="padding:3px 0;border:none;">Harga (+${m[1]}%)</td><td class="mono" style="padding:3px 0;border:none;">${rp(p1)}</td></tr>
              <tr><td class="left text-muted" style="padding:3px 0;border:none;">Harga (+${m[2]}%)</td><td class="mono text-brand" style="padding:3px 0;border:none;">${rp(p2)}</td></tr>
            </tbody>
          </table>
        </div>
      `;
    }).join('');
  }

  function pricingRowsHTML(rows) {
    return rows.map(r => `
      <tr>
        <td class="left" style="font-weight:600;">${esc(r.label)}</td>
        <td class="mono">${fmtInt.format(r.peserta)}</td>
        <td class="mono" style="font-weight:600;">${rp(r.costPerPeserta)}</td>
        <td class="mono">${rp(r.prices[0])}</td>
        <td class="mono">${rp(r.prices[1])}</td>
        <td class="mono text-brand">${rp(r.prices[2])}</td>
      </tr>
    `).join('');
  }

  function renderUnitCostFull(calc) {
    state.unitCost.scenarios.forEach((sc, i) => { document.getElementById(`uc-scen-${i}`).value = sc.peserta; });
    state.unitCost.margins.forEach((m, i) => { document.getElementById(`uc-margin-${i}`).value = m; });
    document.getElementById('uc-sim-slider').value = state.unitCost.simPeserta;
    renderUnitCostSim(calc);

    const m = state.unitCost.margins;
    const opEntries = Object.entries(calc.operasional.programs);
    document.getElementById('uc-programs-container').innerHTML = calc.unitCost.programs.map((p, idx) => {
      const isCustom = !['en', 'id2025', 'preu2026'].includes(p.id);
      const tot = p.totalDirectCost || 1;
      const pc = (p.contentCost / tot) * 100;
      const pl = (p.licenseIspCost / tot) * 100;
      const pb = (p.bcdCost / tot) * 100;
      const linkedOp = p.opKey && p.opKey !== 'none' ? calc.operasional.programs[p.opKey] : null;
      const opOptions = [
        ...opEntries.map(([k, op]) => `<option value="${k}" ${p.opKey === k ? 'selected' : ''}>${esc(op.name)} (${rpShort(op.total)})</option>`),
        `<option value="none" ${!linkedOp ? 'selected' : ''}>Tanpa Aktivitas BCD (Rp 0)</option>`
      ].join('');
      const warn = state.formulaMode === 'excel' && p.id === 'preu2026'
        ? `<div class="alert-banner">Mode Excel Asli: Tabel harga jual di bawah memakai Total Cost Bagian B (${rp(p.baseCostForPricing)}) sesuai sel $C$36 di Excel.</div>`
        : (state.formulaMode === 'excel' && p.id === 'en'
          ? `<div class="alert-banner">Mode Excel Asli: Kolom +${m[2]}% mengalikan harga +${m[0]}% dengan (1 + ${m[2]}%) sesuai sel F24:F26 di Excel.</div>`
          : '');

      return `
        <div class="card card-pad" style="display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-bottom:12px;border-bottom:1px solid var(--border-subtle);">
            <div style="display:flex;align-items:center;gap:8px;min-width:240px;flex:1;">
              <span class="badge badge-neutral mono" style="font-size:12px;padding:3px 8px;">${p.code}</span>
              <input type="text" value="${esc(p.name)}" data-action="uc-prog" data-idx="${idx}" data-field="name" data-uc-title="${p.id}" class="op-title-input" aria-label="Nama program unit cost" />
            </div>
            <div class="toolbar-group">
              <div class="split-box">
                <label>Operasional (Tab 3):
                  <select data-action="uc-opkey" data-idx="${idx}" class="select-compact" style="padding:3px 7px;max-width:230px;">${opOptions}</select>
                </label>
                <label>Pendanaan Rp <input type="number" step="500000" min="0" value="${p.funding}" data-action="uc-prog" data-idx="${idx}" data-field="funding" class="inline-num wide" /></label>
                <label>Masa <input type="number" step="1" min="1" max="20" value="${p.usefulYears}" data-action="uc-prog" data-idx="${idx}" data-field="usefulYears" class="inline-num" /> thn</label>
              </div>
              ${isCustom ? `<button type="button" class="row-del-btn no-print" title="Hapus kartu Unit Cost ini" data-delete-uc-program="${idx}">✕</button>` : ''}
            </div>
          </div>

          ${warn}

          <div class="uc-body-grid">
            <div style="display:flex;flex-direction:column;gap:12px;">
              <table class="fin-table">
                <tbody>
                  <tr>
                    <td class="left text-muted" data-uc="${p.id}-content-label">Produksi Konten (${rpShort(p.funding)} ÷ ${p.usefulYears} thn)</td>
                    <td class="mono" data-uc="${p.id}-content">${rp(p.contentCost)}</td>
                  </tr>
                  <tr>
                    <td class="left text-muted">Biaya Lisensi &amp; ISP (dari Tab 4)</td>
                    <td class="mono" data-uc="${p.id}-lic">${rp(p.licenseIspCost)}</td>
                  </tr>
                  <tr>
                    <td class="left text-muted" data-uc="${p.id}-bcd-label">Aktivitas BCD${linkedOp ? ` (${esc(linkedOp.name)})` : ' (Tidak dipakai)'}</td>
                    <td class="mono" data-uc="${p.id}-bcd">${rp(p.bcdCost)}</td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td class="left">Total Direct Cost / Tahun</td>
                    <td class="mono" data-uc="${p.id}-total">${rp(p.totalDirectCost)}</td>
                  </tr>
                  <tr>
                    <td class="left text-muted" style="font-weight:500;border-top:1px solid var(--border-subtle);">Tanpa Lisensi &amp; ISP (Produksi + BCD)</td>
                    <td class="mono text-muted" style="font-weight:600;border-top:1px solid var(--border-subtle);" data-uc="${p.id}-nolic">${rp(p.costWithoutLicenseIsp)}</td>
                  </tr>
                </tfoot>
              </table>
              <div>
                <div class="stack-bar" style="height:10px;">
                  <div class="stack-bar-seg" data-uc-bar="${p.id}-content" style="width:${pc.toFixed(1)}%;background:var(--chart-1);"></div>
                  <div class="stack-bar-seg" data-uc-bar="${p.id}-lic" style="width:${pl.toFixed(1)}%;background:var(--chart-2);"></div>
                  <div class="stack-bar-seg" data-uc-bar="${p.id}-bcd" style="width:${pb.toFixed(1)}%;background:var(--chart-3);"></div>
                </div>
                <div data-uc-bar-legend="${p.id}" style="display:flex;gap:12px;flex-wrap:wrap;margin-top:6px;font-size:11px;color:var(--text-muted);" class="tabular">
                  <span><span class="legend-dot" style="display:inline-block;width:8px;height:8px;background:var(--chart-1);margin-right:4px;"></span>Konten ${pc.toFixed(0)}%</span>
                  <span><span class="legend-dot" style="display:inline-block;width:8px;height:8px;background:var(--chart-2);margin-right:4px;"></span>Lisensi/ISP ${pl.toFixed(0)}%</span>
                  <span><span class="legend-dot" style="display:inline-block;width:8px;height:8px;background:var(--chart-3);margin-right:4px;"></span>BCD ${pb.toFixed(0)}%</span>
                </div>
              </div>
            </div>

            <div class="table-wrap" style="border:1px solid var(--border);border-radius:10px;overflow:hidden;">
              <table class="fin-table">
                <thead>
                  <tr>
                    <th class="left">Skenario</th>
                    <th>Peserta</th>
                    <th>Cost / Peserta</th>
                    <th>Harga (+${m[0]}%)</th>
                    <th>Harga (+${m[1]}%)</th>
                    <th>Harga (+${m[2]}%)</th>
                  </tr>
                </thead>
                <tbody data-uc-pricing="${p.id}">${pricingRowsHTML(p.pricingRows)}</tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // =========================================================================
  // TAB 3: KEGIATAN OPERASIONAL
  // =========================================================================
  function renderOperasionalFull(calc) {
    document.getElementById('op-salary').value = state.operasional.salary;
    document.getElementById('op-hours-day').value = state.operasional.hoursPerDay;
    document.getElementById('op-days-month').value = state.operasional.daysPerMonth;
    updateOperasionalReadouts(calc);

    document.getElementById('op-programs-grid').innerHTML = Object.keys(calc.operasional.programs).map(key => {
      const p = calc.operasional.programs[key];
      const isCustom = !['en', 'id2025', 'id2026'].includes(key);
      const rowsHTML = p.items.map((it, idx) => {
        const hoursVal = it.hasHours ? it.hours : '';
        const showReset = it.hasManual && it.hasHours;
        return `
          <tr>
            <td class="left" style="padding:5px 4px;">
              <input type="text" value="${esc(it.name)}" placeholder="Nama aktivitas..."
                data-action="op-item" data-key="${key}" data-idx="${idx}" data-field="name"
                class="op-input" />
            </td>
            <td style="padding:5px 4px;width:66px;">
              <input type="number" step="0.5" min="0" value="${hoursVal}" placeholder="—"
                data-action="op-item" data-key="${key}" data-idx="${idx}" data-field="hours"
                class="op-input num" />
            </td>
            <td style="padding:5px 4px;width:136px;">
              <div style="display:flex;align-items:center;gap:4px;">
                <input type="number" step="1000" min="0" value="${Math.round(it.cost)}"
                  data-action="op-item" data-key="${key}" data-idx="${idx}" data-field="cost"
                  data-op-cost="${key}-${idx}"
                  class="op-input num ${showReset ? 'manual' : ''}"
                  title="${showReset ? 'Biaya manual (klik ↺ untuk kembali ke Jam × Tarif/jam)' : 'Ubah langsung untuk memakai biaya manual'}" />
                <button type="button" class="op-reset-btn no-print"
                  data-op-reset="${key}:${idx}"
                  style="display:${showReset ? 'inline-flex' : 'none'};"
                  title="Kembalikan ke otomatis (Jam × Tarif/jam)">↺</button>
              </div>
            </td>
            <td class="center no-print" style="padding:5px 2px;width:28px;">
              <button type="button" class="row-del-btn" title="Hapus aktivitas" data-delete-op-item="${key}:${idx}">✕</button>
            </td>
          </tr>
        `;
      }).join('');

      return `
        <div class="card" style="overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div class="card-header" style="background:var(--bg-subtle);padding:10px 12px;gap:6px;flex-wrap:nowrap;">
              <input type="text" value="${esc(p.name)}" data-action="op-prog-title" data-key="${key}" data-op-title="${key}" class="op-title-input" aria-label="Nama kegiatan operasional" />
              <button type="button" class="btn no-print" style="padding:4px 8px;font-size:11px;" data-add-op-item="${key}">+ Aktivitas</button>
              ${isCustom ? `<button type="button" class="row-del-btn no-print" title="Hapus kartu kegiatan ini" data-delete-op-program="${key}">✕</button>` : ''}
            </div>
            <div style="padding:8px 10px 12px;">
              <table class="fin-table">
                <thead>
                  <tr>
                    <th class="left" style="background:transparent;padding:6px 4px;">Aktivitas</th>
                    <th style="background:transparent;padding:6px 4px;width:66px;">Jam</th>
                    <th style="background:transparent;padding:6px 4px;width:136px;">Biaya (Rp)</th>
                    <th class="center no-print" style="background:transparent;padding:6px 2px;width:28px;"></th>
                  </tr>
                </thead>
                <tbody>${rowsHTML || `<tr><td colspan="4" class="center text-muted" style="padding:14px;">Belum ada aktivitas. Klik <strong>+ Aktivitas</strong>.</td></tr>`}</tbody>
                <tfoot>
                  <tr>
                    <td colspan="2" class="left" style="padding:9px 4px;">Total Direct Cost (Labor)</td>
                    <td class="mono text-brand" style="padding:9px 6px;" data-op-total="${key}">${rp(p.total)}</td>
                    <td class="no-print"></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function updateOperasionalReadouts(calc) {
    document.getElementById('op-hourly-rate').textContent = rp(calc.operasional.hourlyRate);
    document.getElementById('op-monthly-hours').textContent = `${fmtInt.format(calc.operasional.monthlyHours)} jam kerja/bulan`;
    for (const [key, p] of Object.entries(calc.operasional.programs)) {
      p.items.forEach((it, idx) => {
        const costInput = document.querySelector(`[data-op-cost="${key}-${idx}"]`);
        if (costInput && document.activeElement !== costInput) {
          costInput.value = Math.round(it.cost);
        }
        const showReset = it.hasManual && it.hasHours;
        if (costInput) costInput.classList.toggle('manual', showReset);
        const resetBtn = document.querySelector(`[data-op-reset="${key}:${idx}"]`);
        if (resetBtn) resetBtn.style.display = showReset ? 'inline-flex' : 'none';
      });
      const totEl = document.querySelector(`[data-op-total="${key}"]`);
      if (totEl) totEl.textContent = rp(p.total);
    }
  }

  // =========================================================================
  // TAB 4: BIAYA USER
  // =========================================================================
  function renderBiayaUserFull(calc) {
    document.getElementById('bu-dppd-staff').value = state.biayaUser.dppdStaff;

    document.getElementById('tbody-licenses').innerHTML = calc.biayaUser.licenses.map((l, idx) => `
      <tr>
        <td class="left"><input type="text" value="${esc(l.name)}" class="cell-input text" data-action="license" data-idx="${idx}" data-field="name" /></td>
        <td><input type="number" step="1000000" min="0" value="${l.totalPrice}" class="cell-input" data-action="license" data-idx="${idx}" data-field="totalPrice" /></td>
        <td><input type="number" step="10" min="0" value="${l.paidCount}" class="cell-input" data-action="license" data-idx="${idx}" data-field="paidCount" /></td>
        <td><input type="number" step="100" min="0" value="${l.freeCount}" class="cell-input" data-action="license" data-idx="${idx}" data-field="freeCount" /></td>
        <td class="mono" data-lic="${l.id}-total">${fmtInt.format(l.totalLicenses)}</td>
        <td class="mono" style="font-weight:600;" data-lic="${l.id}-unit">${rp(l.pricePerLicense)}</td>
        <td class="center no-print"><button type="button" class="row-del-btn" title="Hapus" data-delete-license="${idx}">✕</button></td>
      </tr>
    `).join('');

    document.getElementById('tbody-isps').innerHTML = calc.biayaUser.isps.map((i, idx) => `
      <tr>
        <td class="left"><input type="text" value="${esc(i.name)}" class="cell-input text" data-action="isp" data-idx="${idx}" data-field="name" /></td>
        <td><input type="number" step="1000000" min="0" value="${i.totalPrice}" class="cell-input" data-action="isp" data-idx="${idx}" data-field="totalPrice" /></td>
        <td><input type="number" step="100" min="0" value="${i.students}" class="cell-input" data-action="isp" data-idx="${idx}" data-field="students" /></td>
        <td><input type="number" step="100" min="0" value="${i.staff}" class="cell-input" data-action="isp" data-idx="${idx}" data-field="staff" /></td>
        <td class="mono" data-isp="${i.id}-total">${fmtInt.format(i.totalUsers)}</td>
        <td class="mono" style="font-weight:600;" data-isp="${i.id}-unit">${rp(i.costPerSso)}</td>
        <td class="center no-print"><button type="button" class="row-del-btn" title="Hapus" data-delete-isp="${idx}">✕</button></td>
      </tr>
    `).join('');

    updateBiayaUserComputed(calc);
  }

  function updateBiayaUserComputed(calc) {
    const bu = calc.biayaUser;
    document.getElementById('bu-kpi-license').textContent = rp(bu.totalLicensePerUser);
    document.getElementById('bu-kpi-isp').textContent = rp(bu.totalIspPerSso);
    document.getElementById('bu-kpi-total-sso').textContent = rp(bu.totalCostPerSso);
    document.getElementById('bu-kpi-dppd').textContent = rp(bu.totalDppdCost);
    document.getElementById('bu-kpi-dppd-sub').textContent = `Untuk ${fmtInt.format(bu.dppdStaff)} staf DPPD`;

    bu.licenses.forEach(l => {
      const t = document.querySelector(`[data-lic="${l.id}-total"]`);
      const u = document.querySelector(`[data-lic="${l.id}-unit"]`);
      if (t) t.textContent = fmtInt.format(l.totalLicenses);
      if (u) u.textContent = rp(l.pricePerLicense);
    });
    document.getElementById('tfoot-licenses').innerHTML = `
      <tr><td colspan="5">Total Harga / Lisensi</td><td class="mono">${rp(bu.totalLicensePerUser)}</td><td class="no-print"></td></tr>
    `;

    bu.isps.forEach(i => {
      const t = document.querySelector(`[data-isp="${i.id}-total"]`);
      const u = document.querySelector(`[data-isp="${i.id}-unit"]`);
      if (t) t.textContent = fmtInt.format(i.totalUsers);
      if (u) u.textContent = rp(i.costPerSso);
    });
    document.getElementById('tfoot-isps').innerHTML = `
      <tr><td colspan="5">Total Biaya ISP / SSO</td><td class="mono">${rp(bu.totalIspPerSso)}</td><td class="no-print"></td></tr>
    `;

    document.getElementById('bu-dppd-breakdown').innerHTML = bu.dppdItems.map(item => `
      <div class="dppd-item">
        <span class="text-muted">${esc(item.name)}</span>
        <span class="mono" style="font-weight:700;">${rp(item.amount)}</span>
      </div>
    `).join('');
  }

  // =========================================================================
  // EXPORTS (Multi-Sheet Excel .xls for all 4 programs + 3 support sheets)
  // =========================================================================
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function xmlEsc(v) {
    return String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function xlsCell(val, style = '') {
    const sAttr = style ? ` ss:StyleID="${style}"` : '';
    if (typeof val === 'number' && Number.isFinite(val)) {
      return `<Cell${sAttr}><Data ss:Type="Number">${val}</Data></Cell>`;
    }
    return `<Cell${sAttr}><Data ss:Type="String">${xmlEsc(val)}</Data></Cell>`;
  }

  function xlsRow(cells) { return `<Row>${cells.join('')}</Row>`; }

  function buildProgramWorksheetXML(pm, progCalc, bucket) {
    if (progCalc.isPackageMode) {
      const rows = [xlsRow([xlsCell(`${pm.fullName} — PERHITUNGAN PAKET MULTI-COURSE`, 'Title')])];
      progCalc.packages.forEach((pkg, pIdx) => {
        rows.push(xlsRow([]));
        rows.push(xlsRow([
          xlsCell(`Paket ${pIdx + 1}: ${pkg.name}`, 'Bold'),
          xlsCell(`Peserta Paket: ${pkg.peserta} org`),
          xlsCell(`Harga Paket (Bulat): ${rp(pkg.hargaPaket)}`),
          xlsCell(`Total Omzet: ${rp(pkg.omzetPackage)}`),
          xlsCell(`Alokasi: ${pkg.allocationMode === 'equal' ? 'Sama Rata' : 'Proporsional Lama'}`)
        ]));
        rows.push(xlsRow([
          'No', 'Nama Course', 'Nama Dosen', 'F/S', 'Pendanaan', 'Skema Tarif', 'Status', 'Tarif Honor', 'Satuan', 'Lama', 'Porsi (%)',
          'Alokasi Omzet', 'Alokasi PPN', 'Direct Cost (Rp)', 'Honor Dosen', 'Tarif PPh 21 (Honor)', 'PPh 21 Honor (perkiraan)', 'Netto',
          'UI', 'Pencipta (*belum dikurangi PPh 21)', 'Tarif PPh 21 (Pencipta)', 'PPh 21 Pencipta (perkiraan)', 'Pendapatan Pencipta (perkiraan)', 'F/S'
        ].map(h => xlsCell(h, 'Header'))));
        pkg.rows.forEach((r, idx) => {
          rows.push(xlsRow([
            xlsCell(idx + 1), xlsCell(r.name), xlsCell(r.lecturer || ''), xlsCell(r.faculty || ''), xlsCell(r.funding.toUpperCase()), xlsCell(r.schemeMeta.label), xlsCell(r.group),
            xlsCell(r.tarif, 'Money'), xlsCell(r.schemeMeta.unit), xlsCell(r.duration), xlsCell(`${(r.share * 100).toFixed(1)}%`),
            xlsCell(Math.round(r.omzet), 'Money'), xlsCell(Math.round(r.ppn), 'Money'), xlsCell(Math.round(r.directCost), 'Money'),
            xlsCell(Math.round(r.honor), 'Money'), xlsCell(`${r.honorPph21Rate}%`), xlsCell(Math.round(r.honorPph21), 'Money'), xlsCell(Math.round(r.netto), 'Money'),
            xlsCell(Math.round(r.ui), 'Money'), xlsCell(Math.round(r.creator), 'Money'),
            xlsCell(`${r.pph21Rate}%`), xlsCell(Math.round(r.pph21), 'Money'), xlsCell(Math.round(r.creatorNet), 'Money'), xlsCell(Math.round(r.fs), 'Money')
          ]));
        });
        rows.push(xlsRow([
          xlsCell(`Total Paket (${pkg.peserta} org)`, 'Bold'), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell('100%', 'Bold'),
          xlsCell(Math.round(pkg.totals.omzet), 'MoneyBold'), xlsCell(Math.round(pkg.totals.ppn), 'MoneyBold'), xlsCell(Math.round(pkg.totals.directCost), 'MoneyBold'),
          xlsCell(Math.round(pkg.totals.honor), 'MoneyBold'), xlsCell(''), xlsCell(Math.round(pkg.totals.honorPph21), 'MoneyBold'), xlsCell(Math.round(pkg.totals.netto), 'MoneyBold'),
          xlsCell(Math.round(pkg.totals.ui), 'MoneyBold'), xlsCell(Math.round(pkg.totals.creator), 'MoneyBold'), xlsCell(''),
          xlsCell(Math.round(pkg.totals.pph21), 'MoneyBold'), xlsCell(Math.round(pkg.totals.creatorNet), 'MoneyBold'), xlsCell(Math.round(pkg.totals.fs), 'MoneyBold')
        ]));
      });
      rows.push(xlsRow([]));
      rows.push(xlsRow([xlsCell(`Rekapitulasi ${pm.code}`, 'Title')]));
      rows.push(xlsRow([xlsCell('Honor Dosen'), xlsCell(Math.round(progCalc.rekap.honor), 'Money')]));
      rows.push(xlsRow([xlsCell('Total PPh 21 Honor Dosen (perkiraan)'), xlsCell(Math.round(progCalc.rekap.honorPph21), 'Money')]));
      rows.push(xlsRow([xlsCell('Bagi Hasil UI'), xlsCell(Math.round(progCalc.rekap.ui), 'Money')]));
      rows.push(xlsRow([xlsCell('Bagi Hasil Pencipta (*belum dikurangi PPh 21)'), xlsCell(Math.round(progCalc.rekap.creator), 'Money')]));
      rows.push(xlsRow([xlsCell('Total PPh 21 Pencipta (perkiraan)'), xlsCell(Math.round(progCalc.rekap.pph21), 'Money')]));
      rows.push(xlsRow([xlsCell('Total Pendapatan Pencipta (perkiraan)'), xlsCell(Math.round(progCalc.rekap.creatorNet), 'Money')]));
      rows.push(xlsRow([xlsCell('Bagi Hasil F/S'), xlsCell(Math.round(progCalc.rekap.fs), 'Money')]));
      rows.push(xlsRow([xlsCell('Total Distribusi', 'Bold'), xlsCell(Math.round(progCalc.rekap.total), 'MoneyBold')]));
      rows.push(xlsRow([xlsCell('Yang Perlu Dibayarkan', 'Bold'), xlsCell(Math.round(progCalc.rekap.payable), 'MoneyBold')]));
      return `<Worksheet ss:Name="${pm.code}"><Table>${rows.join('')}</Table></Worksheet>`;
    }

    const headers = () => [
      'No', 'Nama Course', 'Nama Dosen', 'F/S', 'Pendanaan', 'Jenis & Skema Tarif', 'Status', 'Tarif Honor', 'Satuan', 'Lama', 'Peserta',
      'Harga Diajukan', 'Harga Course', 'Omzet', 'PPN 11%', 'Direct Cost (Rp)',
      'Honor Dosen', 'Tarif PPh 21 (Honor)', 'PPh 21 Honor (perkiraan)', 'Netto', 'BEP', 'UI', 'Pencipta (*belum dikurangi PPh 21)', 'Tarif PPh 21 (Pencipta)', 'PPh 21 Pencipta (perkiraan)', 'Pendapatan Pencipta (perkiraan)', 'F/S'
    ].map(h => xlsCell(h, 'Header'));

    const mapRows = (rows) => rows.map(r => xlsRow([
      xlsCell(r.no), xlsCell(r.name), xlsCell(r.lecturer || ''), xlsCell(r.faculty || ''), xlsCell(r.funding.toUpperCase()), xlsCell(r.schemeMeta.label), xlsCell(r.group),
      xlsCell(r.tarif, 'Money'), xlsCell(r.schemeMeta.unit), xlsCell(r.duration), xlsCell(r.peserta),
      xlsCell(r.proposedPrice, 'Money'), xlsCell(r.hargaCourse, 'Money'), xlsCell(Math.round(r.omzet), 'Money'), xlsCell(r.ppn, 'Money'),
      xlsCell(Math.round(r.directCost), 'Money'),
      xlsCell(Math.round(r.honor), 'Money'), xlsCell(`${r.honorPph21Rate}%`), xlsCell(Math.round(r.honorPph21), 'Money'), xlsCell(Math.round(r.netto), 'Money'),
      xlsCell(r.bepPeserta), xlsCell(Math.round(r.ui), 'Money'), xlsCell(Math.round(r.creator), 'Money'),
      xlsCell(`${r.pph21Rate}%`), xlsCell(Math.round(r.pph21), 'Money'), xlsCell(Math.round(r.creatorNet), 'Money'), xlsCell(Math.round(r.fs), 'Money')
    ]));

    const rows = [
      xlsRow([xlsCell(`${pm.fullName} — Tabel Perhitungan Course (PAUI & F/S)`, 'Title')]),
      xlsRow(headers()),
      ...mapRows(progCalc.rows),
      xlsRow([xlsCell(`Total ${pm.code}`, 'Bold'), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(progCalc.totals.peserta, 'Bold'), xlsCell(''), xlsCell(''), xlsCell(Math.round(progCalc.totals.omzet), 'MoneyBold'), xlsCell(Math.round(progCalc.totals.ppn), 'MoneyBold'), xlsCell(Math.round(progCalc.totals.directCost), 'MoneyBold'), xlsCell(Math.round(progCalc.totals.honor), 'MoneyBold'), xlsCell(''), xlsCell(Math.round(progCalc.totals.honorPph21), 'MoneyBold'), xlsCell(Math.round(progCalc.totals.netto), 'MoneyBold'), xlsCell(''), xlsCell(Math.round(progCalc.totals.ui), 'MoneyBold'), xlsCell(Math.round(progCalc.totals.creator), 'MoneyBold'), xlsCell(''), xlsCell(Math.round(progCalc.totals.pph21), 'MoneyBold'), xlsCell(Math.round(progCalc.totals.creatorNet), 'MoneyBold'), xlsCell(Math.round(progCalc.totals.fs), 'MoneyBold')]),
      xlsRow([]),
      xlsRow([xlsCell(`Rekapitulasi ${pm.code}`, 'Title')]),
      xlsRow([xlsCell('Honor Dosen'), xlsCell(Math.round(progCalc.rekap.honor), 'Money')]),
      xlsRow([xlsCell('Total PPh 21 Honor Dosen (perkiraan)'), xlsCell(Math.round(progCalc.rekap.honorPph21), 'Money')]),
      xlsRow([xlsCell('Bagi Hasil UI'), xlsCell(Math.round(progCalc.rekap.ui), 'Money')]),
      xlsRow([xlsCell('Bagi Hasil Pencipta (*belum dikurangi PPh 21)'), xlsCell(Math.round(progCalc.rekap.creator), 'Money')]),
      xlsRow([xlsCell('Total PPh 21 Pencipta (perkiraan)'), xlsCell(Math.round(progCalc.rekap.pph21), 'Money')]),
      xlsRow([xlsCell('Total Pendapatan Pencipta (perkiraan)'), xlsCell(Math.round(progCalc.rekap.creatorNet), 'Money')]),
      xlsRow([xlsCell('Bagi Hasil F/S'), xlsCell(Math.round(progCalc.rekap.fs), 'Money')]),
      xlsRow([xlsCell('Total Distribusi', 'Bold'), xlsCell(Math.round(progCalc.rekap.total), 'MoneyBold')]),
      xlsRow([xlsCell('Yang Perlu Dibayarkan', 'Bold'), xlsCell(Math.round(progCalc.rekap.payable), 'MoneyBold')])
    ];
    return `<Worksheet ss:Name="${pm.code}"><Table>${rows.join('')}</Table></Worksheet>`;
  }

  function exportExcelMultiSheet() {
    const calc = computeAll(state);
    const progSheets = PROGRAMS_META.map(pm => buildProgramWorksheetXML(pm, calc.programs[pm.id], state.programs[pm.id])).join('');

    const rekapRows = [
      xlsRow([xlsCell('REKAPITULASI GABUNGAN 3 PROGRAM (PREU, NDP, OOC)', 'Title')]),
      xlsRow(['Program', 'Jumlah Course', 'Total Peserta', 'Direct Cost', 'Omzet', 'Honor Dosen', 'Netto', 'Bagi Hasil UI', 'Perlu Dibayarkan'].map(h => xlsCell(h, 'Header'))),
      ...PROGRAMS_META.map(pm => {
        const cp = calc.programs[pm.id];
        return xlsRow([xlsCell(pm.fullName), xlsCell(cp.totalCourses), xlsCell(cp.totalPeserta), xlsCell(Math.round(cp.totalDirectCost), 'Money'), xlsCell(Math.round(cp.totalOmzet), 'Money'), xlsCell(Math.round(cp.rekap.honor), 'Money'), xlsCell(Math.round(cp.totalNetto), 'Money'), xlsCell(Math.round(cp.rekap.ui), 'Money'), xlsCell(Math.round(cp.rekap.payable), 'Money')]);
      }),
      xlsRow([xlsCell('TOTAL GABUNGAN', 'Bold'), xlsCell(calc.grandTotals.courses, 'Bold'), xlsCell(calc.grandTotals.peserta, 'Bold'), xlsCell(Math.round(calc.grandTotals.directCost), 'MoneyBold'), xlsCell(Math.round(calc.grandTotals.omzet), 'MoneyBold'), xlsCell(Math.round(calc.grandTotals.honor), 'MoneyBold'), xlsCell(Math.round(calc.grandTotals.netto), 'MoneyBold'), xlsCell(Math.round(calc.grandTotals.ui), 'MoneyBold'), xlsCell(Math.round(calc.grandTotals.payable), 'MoneyBold')])
    ];

    const m = state.unitCost.margins;
    const s2Rows = [xlsRow([xlsCell('PERHITUNGAN TOTAL COST & ESTIMASI HARGA JUAL', 'Title')])];
    calc.unitCost.programs.forEach(p => {
      s2Rows.push(xlsRow([]));
      s2Rows.push(xlsRow([xlsCell(`${p.code}. ${p.name}`, 'Bold'), xlsCell(`Pendanaan Rp ${fmtInt.format(p.funding)} / ${p.usefulYears} thn`)]));
      s2Rows.push(xlsRow([xlsCell('Produksi Konten'), xlsCell(Math.round(p.contentCost), 'Money')]));
      s2Rows.push(xlsRow([xlsCell('Biaya Lisensi & ISP'), xlsCell(Math.round(p.licenseIspCost), 'Money')]));
      s2Rows.push(xlsRow([xlsCell('Aktivitas B, C, D'), xlsCell(Math.round(p.bcdCost), 'Money')]));
      s2Rows.push(xlsRow([xlsCell('Total Direct Cost', 'Bold'), xlsCell(Math.round(p.totalDirectCost), 'MoneyBold')]));
      s2Rows.push(xlsRow(['Skenario', 'Peserta', 'Cost / Peserta', `Harga (+${m[0]}%)`, `Harga (+${m[1]}%)`, `Harga (+${m[2]}%)`].map(h => xlsCell(h, 'Header'))));
      p.pricingRows.forEach(r => {
        s2Rows.push(xlsRow([xlsCell(r.label), xlsCell(r.peserta), xlsCell(Math.round(r.costPerPeserta), 'Money'), xlsCell(Math.round(r.prices[0]), 'Money'), xlsCell(Math.round(r.prices[1]), 'Money'), xlsCell(Math.round(r.prices[2]), 'Money')]));
      });
    });

    const s3Rows = [
      xlsRow([xlsCell('PERHITUNGAN COST - DIRECT LABOR AKTIVITAS BCD', 'Title')]),
      xlsRow([xlsCell('Gaji Staf / Bulan'), xlsCell(state.operasional.salary, 'Money')]),
      xlsRow([xlsCell('Jam Kerja / Bulan'), xlsCell(calc.operasional.monthlyHours)]),
      xlsRow([xlsCell('Tarif / Jam', 'Bold'), xlsCell(Math.round(calc.operasional.hourlyRate), 'MoneyBold')])
    ];
    Object.keys(calc.operasional.programs).forEach(k => {
      const p = calc.operasional.programs[k];
      s3Rows.push(xlsRow([]));
      s3Rows.push(xlsRow([xlsCell(p.name, 'Bold')]));
      s3Rows.push(xlsRow(['Aktivitas', 'Jam', 'Biaya'].map(h => xlsCell(h, 'Header'))));
      p.items.forEach(it => {
        s3Rows.push(xlsRow([
          xlsCell(it.name),
          it.hasHours ? xlsCell(it.hours) : xlsCell('-'),
          xlsCell(Math.round(it.cost), 'Money')
        ]));
      });
      s3Rows.push(xlsRow([xlsCell('Total Direct Cost (Labor)', 'Bold'), xlsCell(''), xlsCell(Math.round(p.total), 'MoneyBold')]));
    });

    const s4Rows = [
      xlsRow([xlsCell('PERKIRAAN BIAYA PER SSO / EMPLOYEE / STUDENT', 'Title')]),
      xlsRow(['Nama Lisensi', 'Harga Total', 'Jumlah Lisensi', 'Free Lisensi', 'Lisensi Total', 'Harga / Lisensi'].map(h => xlsCell(h, 'Header'))),
      ...calc.biayaUser.licenses.map(l => xlsRow([xlsCell(l.name), xlsCell(l.totalPrice, 'Money'), xlsCell(l.paidCount), xlsCell(l.freeCount), xlsCell(l.totalLicenses), xlsCell(Math.round(l.pricePerLicense), 'Money')])),
      xlsRow([xlsCell('Total Lisensi / User', 'Bold'), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(Math.round(calc.biayaUser.totalLicensePerUser), 'MoneyBold')]),
      xlsRow([]),
      xlsRow(['Nama ISP', 'Harga Total', 'Mahasiswa Aktif', 'Pegawai Aktif', 'Total User', 'Biaya / SSO'].map(h => xlsCell(h, 'Header'))),
      ...calc.biayaUser.isps.map(i => xlsRow([xlsCell(i.name), xlsCell(i.totalPrice, 'Money'), xlsCell(i.students), xlsCell(i.staff), xlsCell(i.totalUsers), xlsCell(Math.round(i.costPerSso), 'Money')])),
      xlsRow([xlsCell('Total ISP / SSO', 'Bold'), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(Math.round(calc.biayaUser.totalIspPerSso), 'MoneyBold')]),
      xlsRow([xlsCell('TOTAL BIAYA PER SSO (G16)', 'Bold'), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(Math.round(calc.biayaUser.totalCostPerSso), 'MoneyBold')])
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
 <Styles>
  <Style ss:ID="Default" ss:Name="Normal"><Font ss:Size="10"/></Style>
  <Style ss:ID="Title"><Font ss:Bold="1" ss:Size="12"/></Style>
  <Style ss:ID="Bold"><Font ss:Bold="1"/></Style>
  <Style ss:ID="Header"><Font ss:Bold="1" ss:Color="#FFFFFF"/><Interior ss:Color="#0F4C5C" ss:Pattern="Solid"/></Style>
  <Style ss:ID="Money"><NumberFormat ss:Format="#,##0"/></Style>
  <Style ss:ID="MoneyBold"><Font ss:Bold="1"/><NumberFormat ss:Format="#,##0"/></Style>
 </Styles>
 <Worksheet ss:Name="Rekap 3 Program"><Table>${rekapRows.join('')}</Table></Worksheet>
 ${progSheets}
 <Worksheet ss:Name="Unit Cost"><Table>${s2Rows.join('')}</Table></Worksheet>
 <Worksheet ss:Name="Kegiatan Operasional"><Table>${s3Rows.join('')}</Table></Worksheet>
 <Worksheet ss:Name="biaya user"><Table>${s4Rows.join('')}</Table></Worksheet>
</Workbook>`;

    downloadFile('HITUNG_PROGRAM_PREU_NDP_OOC.xls', xml, 'application/vnd.ms-excel;charset=utf-8;');
    showToast('File Excel (7 sheet) berhasil diunduh');
  }

  function exportCSV() {
    const calc = computeAll(state);
    const progCalc = calc.programs[state.activeProgram];
    if (progCalc.isPackageMode) {
      const header = ['Program', 'Nama Paket NDP', 'Peserta Paket', 'Harga Paket', 'No', 'Nama Course', 'Nama Dosen', 'F/S', 'Pendanaan', 'Jenis & Skema Tarif', 'Status', 'Tarif Honor', 'Satuan', 'Lama', 'Porsi (%)', 'Alokasi Omzet', 'Alokasi PPN', 'Direct Cost', 'Honor Dosen', 'Tarif PPh 21 (Honor)', 'PPh 21 Honor (perkiraan)', 'Netto', 'UI', 'Pencipta (*belum dikurangi PPh 21)', 'Tarif PPh 21 (Pencipta)', 'PPh 21 Pencipta (perkiraan)', 'Pendapatan Pencipta (perkiraan)', 'F/S'];
      const lines = [header.join(',')];
      progCalc.packages.forEach(pkg => pkg.rows.forEach((r, idx) => {
        lines.push([
          'NDP', `"${String(pkg.name).replace(/"/g, '""')}"`, pkg.peserta, pkg.hargaPaket, idx + 1, `"${String(r.name).replace(/"/g, '""')}"`, `"${String(r.lecturer || '').replace(/"/g, '""')}"`, `"${String(r.faculty || '').replace(/"/g, '""')}"`, r.funding.toUpperCase(),
          `"${r.schemeMeta.label}"`, r.group, r.tarif, r.schemeMeta.unit, r.duration,
          `${(r.share * 100).toFixed(1)}%`, Math.round(r.omzet), Math.round(r.ppn), Math.round(r.directCost),
          Math.round(r.honor), `${r.honorPph21Rate}%`, Math.round(r.honorPph21), Math.round(r.netto), Math.round(r.ui), Math.round(r.creator), `${r.pph21Rate}%`,
          Math.round(r.pph21), Math.round(r.creatorNet), Math.round(r.fs)
        ].join(','));
      }));
      downloadFile('hasil_ndp.csv', '\uFEFF' + lines.join('\n'), 'text/csv;charset=utf-8;');
      showToast('File CSV program NDP berhasil diunduh');
      return;
    }
    const header = ['Program', 'No', 'Nama Course', 'Nama Dosen', 'F/S', 'Pendanaan', 'Jenis & Skema Tarif', 'Status', 'Tarif Honor', 'Satuan', 'Lama', 'Peserta', 'Harga Diajukan', 'Harga Course', 'Omzet', 'PPN 11%', 'Direct Cost', 'Honor Dosen', 'Tarif PPh 21 (Honor)', 'PPh 21 Honor (perkiraan)', 'Netto', 'BEP', 'UI', 'Pencipta (*belum dikurangi PPh 21)', 'Tarif PPh 21 (Pencipta)', 'PPh 21 Pencipta (perkiraan)', 'Pendapatan Pencipta (perkiraan)', 'F/S'];
    const lines = [header.join(',')];
    progCalc.rows.forEach(r => {
      lines.push([
        state.activeProgram, r.no, `"${String(r.name).replace(/"/g, '""')}"`, `"${String(r.lecturer || '').replace(/"/g, '""')}"`, `"${String(r.faculty || '').replace(/"/g, '""')}"`, r.funding.toUpperCase(), `"${r.schemeMeta.label}"`, r.group,
        r.tarif, r.schemeMeta.unit, r.duration, r.peserta, r.proposedPrice, r.hargaCourse, Math.round(r.omzet), r.ppn,
        Math.round(r.directCost), Math.round(r.honor), `${r.honorPph21Rate}%`, Math.round(r.honorPph21), Math.round(r.netto),
        r.bepPeserta, Math.round(r.ui), Math.round(r.creator), `${r.pph21Rate}%`, Math.round(r.pph21), Math.round(r.creatorNet), Math.round(r.fs)
      ].join(','));
    });
    downloadFile(`hasil_${state.activeProgram.toLowerCase()}.csv`, '\uFEFF' + lines.join('\n'), 'text/csv;charset=utf-8;');
    showToast(`File CSV program ${state.activeProgram} berhasil diunduh`);
  }

  function exportJSON() {
    const payload = { version: 3, exportedAt: new Date().toISOString(), state, computed: computeAll(state) };
    downloadFile('backup_kalkulator_program.json', JSON.stringify(payload, null, 2), 'application/json');
    showToast('Backup JSON berhasil disimpan');
  }

  // =========================================================================
  // EXCEL IMPORT (.xlsx / .xls XML / .csv / .tsv) & TEMPLATE (.xlsx) BUILDER
  // 100% client-side, zero external dependencies
  // =========================================================================
  const CRC32_TABLE = (() => {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32Bytes(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC32_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function buildZipStore(entries) {
    const enc = new TextEncoder();
    const parts = [];
    const central = [];
    let offset = 0;
    for (const entry of entries) {
      const nameBytes = enc.encode(entry.name);
      const dataBytes = typeof entry.data === 'string' ? enc.encode(entry.data) : entry.data;
      const crc = crc32Bytes(dataBytes);
      const lfh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lfh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lfh.set(nameBytes, 30);
      parts.push(lfh, dataBytes);

      const cdh = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cdh.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      cdh.set(nameBytes, 46);
      central.push(cdh);
      offset += lfh.length + dataBytes.length;
    }
    const cdSize = central.reduce((s, b) => s + b.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    return new Blob([...parts, ...central, eocd], {
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
  }

  function colIdxToLetter(idx) {
    let s = '';
    let n = idx + 1;
    while (n > 0) {
      const rem = (n - 1) % 26;
      s = String.fromCharCode(65 + rem) + s;
      n = Math.floor((n - 1) / 26);
    }
    return s;
  }

  function colLetterToIdx(letters) {
    let n = 0;
    for (let i = 0; i < letters.length; i++) {
      n = n * 26 + (letters.charCodeAt(i) - 64);
    }
    return n - 1;
  }

  function buildXlsxBlob(sheetName, rows) {
    const safeName = String(sheetName || 'Data').replace(/[\\/*?:[\]]/g, '').slice(0, 31) || 'Data';
    const sheetRowsXml = rows.map((row, rIdx) => {
      const rNum = rIdx + 1;
      const cellsXml = row.map((val, cIdx) => {
        if (val === null || val === undefined || val === '') return '';
        const ref = `${colIdxToLetter(cIdx)}${rNum}`;
        const styleAttr = rIdx === 0 ? ' s="1"' : '';
        if (typeof val === 'number' && Number.isFinite(val)) {
          return `<c r="${ref}"${styleAttr}><v>${val}</v></c>`;
        }
        return `<c r="${ref}" t="inlineStr"${styleAttr}><is><t>${esc(String(val))}</t></is></c>`;
      }).join('');
      return `<row r="${rNum}">${cellsXml}</row>`;
    }).join('');

    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
  <Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
  <Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`;
    const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`;
    const workbookXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets><sheet name="${esc(safeName)}" sheetId="1" r:id="rId1"/></sheets>
</workbook>`;
    const wbRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;
    const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>
  <fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>
  <borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs>
</styleSheet>`;
    const sheetXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <sheetData>${sheetRowsXml}</sheetData>
</worksheet>`;

    return buildZipStore([
      { name: '[Content_Types].xml', data: contentTypes },
      { name: '_rels/.rels', data: rootRels },
      { name: 'xl/workbook.xml', data: workbookXml },
      { name: 'xl/_rels/workbook.xml.rels', data: wbRels },
      { name: 'xl/styles.xml', data: stylesXml },
      { name: 'xl/worksheets/sheet1.xml', data: sheetXml }
    ]);
  }

  function downloadExcelTemplate(progId) {
    const calc = computeAll(state);
    const dcPaui = calc.unitCost.directCostPresets[1] ? calc.unitCost.directCostPresets[1].value : 2044167;
    const dcFs = calc.unitCost.directCostPresets[2] ? calc.unitCost.directCostPresets[2].value : 377500;
    let rows;
    if (progId === 'NDP') {
      rows = [
        ['Nama Paket NDP', 'Peserta Paket', 'Harga Diajukan Paket', 'Alokasi', 'No', 'Nama Course dalam Paket NDP', 'Nama Dosen', 'F/S', 'Pendanaan', 'Jenis & Skema Tarif', 'Status', 'Tarif Honor', 'Lama', 'Direct Cost (Rp)', 'Tarif PPh 21 (Honor)', 'Tarif PPh 21 (Pencipta)'],
        ['NDP Judul XX', 30, 1500000, 'Proporsional Lama', 1, 'Course 1 (Pendanaan PAUI)', 'Dr. Ahmad Wijaya', 'FMIPA', 'PAUI', 'Kredit — Instructor-Led', 'Baru', 500000, 2, dcPaui, 5, 5],
        ['NDP Judul XX', 30, 1500000, 'Proporsional Lama', 2, 'Course 2 (Pendanaan PAUI)', 'Dr. Siti Rahayu', 'FEB', 'PAUI', 'Kredit — Instructor-Led', 'Baru', 500000, 2, dcPaui, 5, 5],
        ['NDP Judul XX', 30, 1500000, 'Proporsional Lama', 3, 'Course 3 (Pendanaan F/S)', 'Prof. Budi Santoso', 'FT', 'F/S', 'Kredit — Instructor-Led', 'Baru', 500000, 2, dcFs, 5, 5]
      ];
    } else if (progId === 'OOC') {
      rows = [
        ['No', 'Nama Course', 'Nama Dosen', 'F/S', 'Pendanaan', 'Jenis & Skema Tarif', 'Status', 'Tarif Honor', 'Lama', 'Peserta', 'Harga Diajukan', 'Direct Cost (Rp)', 'Tarif PPh 21 (Honor)', 'Tarif PPh 21 (Pencipta)'],
        [1, 'OOC Pengantar Literasi Digital', 'Dr. Ahmad Wijaya', 'FASILKOM', 'PAUI', 'Non-Kredit — Self-Paced', 'Baru', 5556, 10, 60, 150000, dcPaui, 5, 5],
        [2, 'OOC Komunikasi Profesional', 'Dr. Siti Rahayu', 'FISIP', 'F/S', 'Non-Kredit — Instructor-Led', 'Rerun', 11111, 12, 40, 200000, dcFs, 5, 5]
      ];
    } else {
      rows = [
        ['No', 'Nama Course', 'Nama Dosen', 'F/S', 'Pendanaan', 'Jenis & Skema Tarif', 'Status', 'Tarif Honor', 'Lama', 'Peserta', 'Harga Diajukan', 'Direct Cost (Rp)', 'Tarif PPh 21 (Honor)', 'Tarif PPh 21 (Pencipta)'],
        [1, 'Pre-University 2026 Ilmu Bumi', 'Dr. Ahmad Wijaya', 'FMIPA', 'PAUI', 'Kredit — Instructor-Led', 'Baru', 500000, 2, 45, 250000, dcPaui, 5, 5],
        [2, 'Pre-University 2026 Biologi Umum', 'Dr. Siti Rahayu', 'FK', 'F/S', 'Kredit — Instructor-Led', 'Rerun', 500000, 2, 78, 200000, dcFs, 5, 5]
      ];
    }
    const blob = buildXlsxBlob(`Template ${progId}`, rows);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Template_Import_${progId}.xlsx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Template_Import_${progId}.xlsx berhasil diunduh`);
  }

  async function unzipXlsxEntries(arrayBuffer) {
    const bytes = new Uint8Array(arrayBuffer);
    const view = new DataView(arrayBuffer);
    let eocd = -1;
    const minPos = Math.max(0, bytes.length - 65557);
    for (let i = bytes.length - 22; i >= minPos; i--) {
      if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error('File ZIP/XLSX tidak valid');

    const totalEntries = view.getUint16(eocd + 10, true);
    let pos = view.getUint32(eocd + 16, true);
    const dec = new TextDecoder('utf-8');
    const files = {};

    for (let i = 0; i < totalEntries; i++) {
      if (pos + 46 > bytes.length || view.getUint32(pos, true) !== 0x02014b50) break;
      const method = view.getUint16(pos + 10, true);
      const compSize = view.getUint32(pos + 20, true);
      const nameLen = view.getUint16(pos + 28, true);
      const extraLen = view.getUint16(pos + 30, true);
      const commentLen = view.getUint16(pos + 32, true);
      const localOffset = view.getUint32(pos + 42, true);
      const name = dec.decode(bytes.subarray(pos + 46, pos + 46 + nameLen));
      pos += 46 + nameLen + extraLen + commentLen;

      if (!/^xl\/(workbook\.xml|_rels\/workbook\.xml\.rels|sharedStrings\.xml|worksheets\/[^/]+\.xml)$/i.test(name)) {
        continue;
      }
      if (localOffset + 30 > bytes.length || view.getUint32(localOffset, true) !== 0x04034b50) continue;
      const lNameLen = view.getUint16(localOffset + 26, true);
      const lExtraLen = view.getUint16(localOffset + 28, true);
      const dataStart = localOffset + 30 + lNameLen + lExtraLen;
      const rawChunk = bytes.subarray(dataStart, dataStart + compSize);

      let outBytes;
      if (method === 0) {
        outBytes = rawChunk;
      } else if (method === 8) {
        if (typeof DecompressionStream === 'undefined') {
          throw new Error('Browser tidak mendukung DecompressionStream untuk membaca .xlsx terkompresi. Gunakan format .csv atau browser modern.');
        }
        const ds = new DecompressionStream('deflate-raw');
        const inflated = await new Response(new Blob([rawChunk]).stream().pipeThrough(ds)).arrayBuffer();
        outBytes = new Uint8Array(inflated);
      } else {
        continue;
      }
      files[name.toLowerCase()] = dec.decode(outBytes);
    }
    return files;
  }

  function xmlDirectChildren(el, localName) {
    const out = [];
    for (let n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 1 && n.localName === localName) out.push(n);
    }
    return out;
  }

  function xmlAllByLocal(root, localName) {
    const all = root.getElementsByTagName('*');
    const out = [];
    for (let i = 0; i < all.length; i++) {
      if (all[i].localName === localName) out.push(all[i]);
    }
    return out;
  }

  async function parseXlsxBuffer(arrayBuffer) {
    const files = await unzipXlsxEntries(arrayBuffer);
    const parser = new DOMParser();
    const wbXml = files['xl/workbook.xml'];
    if (!wbXml) throw new Error('File .xlsx tidak memiliki xl/workbook.xml');

    const wbDoc = parser.parseFromString(wbXml, 'application/xml');
    const relsMap = {};
    const relsXml = files['xl/_rels/workbook.xml.rels'];
    if (relsXml) {
      const relsDoc = parser.parseFromString(relsXml, 'application/xml');
      xmlAllByLocal(relsDoc, 'Relationship').forEach(rel => {
        const id = rel.getAttribute('Id');
        let target = rel.getAttribute('Target') || '';
        target = target.replace(/^\/+/, '');
        if (!target.toLowerCase().startsWith('xl/')) target = 'xl/' + target.replace(/^\.\//, '');
        if (id) relsMap[id] = target.toLowerCase();
      });
    }

    const sharedStrings = [];
    const ssXml = files['xl/sharedstrings.xml'];
    if (ssXml) {
      const ssDoc = parser.parseFromString(ssXml, 'application/xml');
      xmlAllByLocal(ssDoc, 'si').forEach(si => {
        const tNodes = xmlAllByLocal(si, 't');
        sharedStrings.push(tNodes.map(t => t.textContent || '').join(''));
      });
    }

    const sheets = [];
    const sheetEls = xmlAllByLocal(wbDoc, 'sheet');
    sheetEls.forEach((shEl, sIdx) => {
      const name = shEl.getAttribute('name') || `Sheet ${sIdx + 1}`;
      let rid = shEl.getAttribute('r:id');
      if (!rid) {
        for (let a = 0; a < shEl.attributes.length; a++) {
          if (shEl.attributes[a].localName === 'id') { rid = shEl.attributes[a].value; break; }
        }
      }
      const path = (rid && relsMap[rid]) || `xl/worksheets/sheet${sIdx + 1}.xml`;
      const sXml = files[path];
      if (!sXml) return;

      const sDoc = parser.parseFromString(sXml, 'application/xml');
      const rows = [];
      xmlAllByLocal(sDoc, 'row').forEach(rowEl => {
        const rowVals = [];
        let fallbackCol = 0;
        xmlDirectChildren(rowEl, 'c').forEach(cEl => {
          const ref = cEl.getAttribute('r') || '';
          const m = ref.match(/^([A-Z]+)\d+$/i);
          const colIdx = m ? colLetterToIdx(m[1].toUpperCase()) : fallbackCol;
          fallbackCol = colIdx + 1;
          const t = cEl.getAttribute('t') || '';
          let val = '';
          if (t === 's') {
            const vEl = xmlDirectChildren(cEl, 'v')[0];
            const idx = vEl ? parseInt(vEl.textContent || '', 10) : -1;
            val = idx >= 0 && idx < sharedStrings.length ? sharedStrings[idx] : '';
          } else if (t === 'inlineStr') {
            val = xmlAllByLocal(cEl, 't').map(x => x.textContent || '').join('');
          } else if (t === 'str' || t === 'e') {
            const vEl = xmlDirectChildren(cEl, 'v')[0];
            val = vEl ? (vEl.textContent || '') : '';
          } else if (t === 'b') {
            const vEl = xmlDirectChildren(cEl, 'v')[0];
            val = vEl && vEl.textContent === '1' ? 'TRUE' : 'FALSE';
          } else {
            const vEl = xmlDirectChildren(cEl, 'v')[0];
            if (vEl && vEl.textContent !== '') {
              const n = Number(vEl.textContent);
              val = Number.isFinite(n) ? n : vEl.textContent;
            }
          }
          rowVals[colIdx] = val;
        });
        if (rowVals.some(v => v !== undefined && v !== '')) rows.push(rowVals);
      });
      sheets.push({ name, rows });
    });
    return sheets;
  }

  function parseXmlExcel(text) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(text, 'application/xml');
    const wsList = xmlAllByLocal(doc, 'Worksheet');
    if (!wsList.length) throw new Error('Format XML Excel tidak dikenali');
    return wsList.map((ws, idx) => {
      const name = ws.getAttribute('ss:Name') || ws.getAttribute('Name') || `Sheet ${idx + 1}`;
      const rows = [];
      xmlAllByLocal(ws, 'Row').forEach(rEl => {
        const vals = [];
        let col = 0;
        xmlDirectChildren(rEl, 'Cell').forEach(cEl => {
          const idxAttr = cEl.getAttribute('ss:Index') || cEl.getAttribute('Index');
          if (idxAttr) col = Math.max(0, parseInt(idxAttr, 10) - 1);
          const dEl = xmlDirectChildren(cEl, 'Data')[0];
          if (dEl) {
            const dtype = dEl.getAttribute('ss:Type') || dEl.getAttribute('Type') || '';
            const raw = dEl.textContent || '';
            vals[col] = dtype === 'Number' && Number.isFinite(Number(raw)) ? Number(raw) : raw;
          }
          col++;
        });
        if (vals.some(v => v !== undefined && v !== '')) rows.push(vals);
      });
      return { name, rows };
    });
  }

  function parseDelimitedText(text, fileName) {
    const clean = text.replace(/^\uFEFF/, '');
    const sampleLines = clean.split(/\r?\n/).filter(l => l.trim()).slice(0, 5);
    const countOutsideQuotes = (str, ch) => {
      let inQ = false, c = 0;
      for (let i = 0; i < str.length; i++) {
        if (str[i] === '"') inQ = !inQ;
        else if (!inQ && str[i] === ch) c++;
      }
      return c;
    };
    const counts = {
      '\t': sampleLines.reduce((s, l) => s + countOutsideQuotes(l, '\t'), 0),
      ';': sampleLines.reduce((s, l) => s + countOutsideQuotes(l, ';'), 0),
      ',': sampleLines.reduce((s, l) => s + countOutsideQuotes(l, ','), 0)
    };
    let delim = ',';
    if (counts['\t'] > counts[','] && counts['\t'] >= counts[';']) delim = '\t';
    else if (counts[';'] > counts[',']) delim = ';';

    const rows = [];
    let row = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (inQuotes) {
        if (ch === '"' && clean[i + 1] === '"') { cur += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else cur += ch;
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === delim) { row.push(cur); cur = ''; }
        else if (ch === '\r' || ch === '\n') {
          if (ch === '\r' && clean[i + 1] === '\n') i++;
          row.push(cur);
          if (row.some(v => String(v).trim() !== '')) rows.push(row);
          row = []; cur = '';
        } else {
          cur += ch;
        }
      }
    }
    if (cur !== '' || row.length) {
      row.push(cur);
      if (row.some(v => String(v).trim() !== '')) rows.push(row);
    }
    return [{ name: String(fileName || 'CSV').replace(/\.[^.]+$/, ''), rows }];
  }

  async function parseSpreadsheetFile(file) {
    const buf = await file.arrayBuffer();
    const head = new Uint8Array(buf.slice(0, 4));
    const isZip = head[0] === 0x50 && head[1] === 0x4b && head[2] === 0x03 && head[3] === 0x04;
    if (isZip) return await parseXlsxBuffer(buf);

    // Check legacy binary BIFF .xls (OLE2 compound document)
    const isOle = head[0] === 0xd0 && head[1] === 0xcf && head[2] === 0x11 && head[3] === 0xe0;
    if (isOle) {
      throw new Error('Format .xls biner lama (Excel 97-2003) belum didukung langsung. Simpan ulang file sebagai .xlsx atau .csv dari Excel lalu import kembali.');
    }

    const text = new TextDecoder('utf-8').decode(buf);
    if (text.includes('<Workbook') || text.includes('<ss:Workbook')) {
      return parseXmlExcel(text);
    }
    return parseDelimitedText(text, file.name);
  }

  function parseFlexNumber(val) {
    if (typeof val === 'number') return Number.isFinite(val) ? val : 0;
    if (val === null || val === undefined) return 0;
    let s = String(val).trim();
    if (!s) return 0;
    s = s.replace(/rp\.?/gi, '').replace(/%/g, '').replace(/\s+/g, '');
    if (!s || s === '-' || s === '—') return 0;
    const neg = s.startsWith('-') || (s.startsWith('(') && s.endsWith(')'));
    s = s.replace(/[()+-]/g, '');
    const dots = (s.match(/\./g) || []).length;
    const commas = (s.match(/,/g) || []).length;
    if (dots > 0 && commas > 0) {
      if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
        s = s.replace(/\./g, '').replace(',', '.');
      } else {
        s = s.replace(/,/g, '');
      }
    } else if (dots > 1) {
      s = s.replace(/\./g, '');
    } else if (commas > 1) {
      s = s.replace(/,/g, '');
    } else if (dots === 1) {
      const after = s.split('.')[1];
      if (after && after.length === 3) s = s.replace('.', '');
    } else if (commas === 1) {
      const after = s.split(',')[1];
      if (after && after.length === 3) s = s.replace(',', '');
      else s = s.replace(',', '.');
    }
    const n = Number(s);
    if (!Number.isFinite(n)) return 0;
    return neg ? -n : n;
  }

  const FACULTY_CODE_RE = /^(ft|feb|fk|fkg|fkm|fik|fh|fib|fisip|fia|fmipa|fasilkom|farmasi|ffarmasi|fpsikologi|psikologi|vokasi|sppb|sil|sksg|pascasarjana)$/i;

  function cleanCellText(v) {
    return String(v ?? '').replace(/[\u200B-\u200D\u2060\uFEFF]/g, '').replace(/\s+/g, ' ').trim();
  }

  function normHeader(v) {
    return cleanCellText(v).toLowerCase();
  }

  function guessProgramFromSheetName(sheetName) {
    const s = normHeader(sheetName);
    if (!s) return null;
    if (s.includes('rekap') || s.includes('unit cost') || s.includes('operasional') || s.includes('biaya user') || s.includes('master')) return null;
    if (s.includes('preu') || s.includes('pre-u') || s.includes('pre u')) return 'PREU';
    if (s.includes('ndp')) return 'NDP';
    if (s.includes('ooc') || s.includes('mooc')) return 'OOC';
    return null;
  }

  function detectHeaderRowMap(row) {
    const map = {};
    const genericPphCols = [];
    let hits = 0;
    let inRightCalcZone = false;
    row.forEach((cell, idx) => {
      const h = normHeader(cell);
      if (!h) return;
      if (
        h.includes('omzet') ||
        h.includes('netto') ||
        h.includes('pencipta') ||
        (h.includes('honor dosen') && !h.includes('tarif')) ||
        h === 'ui' ||
        h === 'bep'
      ) {
        inRightCalcZone = true;
      }
      if (map.pkgName === undefined && !h.includes('nama course') && (h.includes('nama paket') || h === 'paket' || h.includes('paket ndp') || h.includes('ndp judul') || h.includes('judul ndp') || h.includes('jenis ndp'))) {
        map.pkgName = idx; hits++; return;
      }
      if (map.alloc === undefined && (h.includes('alokasi') && !h.includes('omzet') && !h.includes('ppn'))) {
        map.alloc = idx; hits++; return;
      }
      if (map.name === undefined && (h.includes('nama course') || h.includes('jenis pembelajaran') || h.includes('mata kuliah') || h.includes('judul course') || h === 'course' || h === 'nama' || h === 'pembelajaran')) {
        map.name = idx; hits++; return;
      }
      if (map.lecturer === undefined && !h.includes('honor') && !h.includes('pph') && (h.includes('nama dosen') || h === 'dosen' || h.includes('pengajar') || h.includes('instruktur') || h.includes('lecturer'))) {
        map.lecturer = idx; hits++; return;
      }
      if (map.funding === undefined && (h.includes('pendanaan') || h.includes('sumber dana') || h === 'dana' || h === 'funding')) {
        map.funding = idx; hits++; return;
      }
      if (!inRightCalcZone && map.faculty === undefined && !h.includes('bagi hasil') && !h.includes('%') && (h === 'f/s' || h === 'fs' || h === 'f/s/v' || h.includes('fakultas') || h === 'faculty')) {
        map.faculty = idx; hits++; return;
      }
      if (map.scheme === undefined && (h.includes('skema') || h.includes('jenis program') || h.includes('jenis &') || h === 'scheme' || h === 'kategori')) {
        map.scheme = idx; hits++; return;
      }
      if (map.status === undefined && (h === 'status' || h === 'tipe' || h.includes('baru/rerun') || h.includes('status course'))) {
        map.status = idx; hits++; return;
      }
      if (!h.includes('perkiraan') && !h.includes('pendapatan') && !h.includes('belum dikurangi')) {
        if (map.honorPph21 === undefined && (h.includes('pph') && h.includes('honor'))) {
          map.honorPph21 = idx; hits++; return;
        }
        if (map.pph21 === undefined && (h.includes('pph') && h.includes('pencipta'))) {
          map.pph21 = idx; hits++; return;
        }
        if (h.includes('tarif pph') || h === 'pph 21' || h === 'pph21' || h === 'pajak') {
          genericPphCols.push(idx); hits++; return;
        }
      }
      if (map.tarif === undefined && (h === 'tarif' || h.includes('tarif') || h.includes('honor/sks') || h.includes('honor per')) && !h.includes('pph') && !h.includes('skema')) {
        map.tarif = idx; hits++; return;
      }
      if (map.unit === undefined && (h === 'satuan' || h === 'unit')) {
        map.unit = idx; hits++; return;
      }
      if (map.peserta === undefined && (h.includes('peserta') || h.includes('participant'))) {
        map.peserta = idx; hits++; return;
      }
      if (map.duration === undefined && (h.includes('lama') || h.includes('durasi') || h === 'sks' || h === 'jam' || h === 'duration')) {
        map.duration = idx; hits++; return;
      }
      if (map.proposedPrice === undefined && !h.includes('ppn') && (h.includes('diajukan') || h.includes('harga awal') || h.includes('proposed'))) {
        map.proposedPrice = idx; hits++; return;
      }
      if (map.hargaCourse === undefined && (h.includes('harga course') || h.includes('harga paket') || h === 'harga')) {
        map.hargaCourse = idx; hits++; return;
      }
      if (map.ppn === undefined && h.includes('ppn') && !h.includes('harga course') && !h.includes('harga paket')) {
        map.ppn = idx; hits++; return;
      }
      if (map.directCost === undefined && (h.includes('direct cost') || h.includes('operasional') || h.includes('biaya langsung'))) {
        map.directCost = idx; hits++; return;
      }
    });
    if (genericPphCols.length >= 2) {
      if (map.honorPph21 === undefined) map.honorPph21 = genericPphCols[0];
      if (map.pph21 === undefined) map.pph21 = genericPphCols[1];
    } else if (genericPphCols.length === 1) {
      if (map.pph21 === undefined) map.pph21 = genericPphCols[0];
      else if (map.honorPph21 === undefined) map.honorPph21 = genericPphCols[0];
    }
    if (map.name !== undefined && hits >= 2) return map;
    return null;
  }

  function inferSchemeFromRow(schemeText, unitText, tarifVal, fallbackScheme) {
    const st = normHeader(schemeText);
    const ut = normHeader(unitText);
    if (st) {
      if (st.includes('self') || st.includes('paced') || st.includes('sp')) return 'nonkredit_sp';
      if (st.includes('non') || st.includes('jam')) return 'nonkredit_il';
      if (st.includes('kredit') || st.includes('sks')) return 'kredit_il';
    }
    if (ut) {
      if (ut.includes('sks')) return 'kredit_il';
      if (ut.includes('jam') || ut.includes('hour')) {
        return tarifVal > 0 && tarifVal <= 7500 ? 'nonkredit_sp' : 'nonkredit_il';
      }
    }
    if (tarifVal > 0) {
      if (tarifVal >= 100000) return 'kredit_il';
      if (tarifVal <= 7500) return 'nonkredit_sp';
      return 'nonkredit_il';
    }
    return fallbackScheme || 'kredit_il';
  }

  function normalizePphRate(raw) {
    if (raw === null || raw === undefined || String(raw).trim() === '') return 5;
    let v = parseFlexNumber(raw);
    if (v > 0 && v <= 0.5) v = v * 100;
    if (v <= 0) return 5;
    let best = 5;
    let bestDiff = Infinity;
    for (const r of PPH21_RATES) {
      const d = Math.abs(r - v);
      if (d < bestDiff) { bestDiff = d; best = r; }
    }
    return best;
  }

  function extractProgramImport(sheetRows, targetProgram, calc, ndpFallback) {
    const meta = PROGRAMS_META.find(p => p.id === targetProgram) || PROGRAMS_META[0];
    const dcPaui = calc.unitCost.directCostPresets[1] ? calc.unitCost.directCostPresets[1].value : 2044167;
    const dcFs = calc.unitCost.directCostPresets[2] ? calc.unitCost.directCostPresets[2].value : 377500;

    let colMap = null;
    let sectionFunding = 'paui';
    let sectionGroup = 'Baru';
    let lastPkgName = '';
    let lastPkgFunding = 'paui';
    let lastPkgPeserta = 0;
    let lastPkgHasPeserta = false;
    let lastPkgPrice = 0;
    let lastPkgAlloc = 'duration';
    const rawItems = [];

    for (let rIdx = 0; rIdx < sheetRows.length; rIdx++) {
      const row = sheetRows[rIdx] || [];
      const rowJoined = row.map(c => normHeader(c)).filter(Boolean).join(' ');
      if (!rowJoined) continue;

      // Detect header row
      const detectedMap = detectHeaderRowMap(row);
      if (detectedMap) {
        colMap = detectedMap;
        lastPkgName = '';
        lastPkgFunding = sectionFunding;
        lastPkgPeserta = 0;
        lastPkgHasPeserta = false;
        lastPkgPrice = 0;
        lastPkgAlloc = 'duration';
        continue;
      }

      if (rowJoined.includes('pendanaan f/s') || rowJoined.includes('pendanaan fakultas') || rowJoined.includes('— f/s') || rowJoined.includes('- f/s')) {
        sectionFunding = 'fs';
      } else if (rowJoined.includes('pendanaan paui') || rowJoined.includes('— paui') || rowJoined.includes('- paui')) {
        sectionFunding = 'paui';
      }
      if (/\brerun\b/.test(rowJoined) && !/\bbaru\b/.test(rowJoined) && (!colMap || !cleanCellText(row[colMap.tarif]))) {
        sectionGroup = 'Rerun';
      } else if (/\bbaru\b/.test(rowJoined) && !/\brerun\b/.test(rowJoined) && (!colMap || !cleanCellText(row[colMap.tarif]))) {
        sectionGroup = 'Baru';
      }

      if (!colMap) continue;

      const firstCellLow = normHeader(row[0]);
      if (/^(total|jumlah|subtotal)$/.test(firstCellLow)) continue;

      let nameRaw = cleanCellText(row[colMap.name]);
      let facultyRaw = colMap.faculty !== undefined ? cleanCellText(row[colMap.faculty]) : '';
      if (colMap.faculty !== undefined && FACULTY_CODE_RE.test(nameRaw) && facultyRaw.length >= 12 && !FACULTY_CODE_RE.test(facultyRaw)) {
        const tmp = nameRaw;
        nameRaw = facultyRaw;
        facultyRaw = tmp;
      }

      const nameLow = nameRaw.toLowerCase();
      if (!nameRaw) continue;
      if (/^(total|jumlah|subtotal|rekap|honor dosen|bagi hasil|yang perlu|catatan|keterangan|program kredit|program non|program ndp|a$|b$|c$|d$)/.test(nameLow)) {
        continue;
      }

      const fundingCell = colMap.funding !== undefined ? normHeader(row[colMap.funding]) : '';
      let funding = sectionFunding;
      if (fundingCell) {
        if (fundingCell.includes('f/s') || fundingCell === 'fs' || fundingCell.includes('fakultas') || fundingCell.includes('sekolah')) funding = 'fs';
        else if (fundingCell.includes('paui') || fundingCell === 'pau') funding = 'paui';
      }

      const statusCell = colMap.status !== undefined ? normHeader(row[colMap.status]) : '';
      let group = sectionGroup;
      if (statusCell) group = statusCell.includes('rerun') ? 'Rerun' : 'Baru';

      const tarifRaw = colMap.tarif !== undefined ? parseFlexNumber(row[colMap.tarif]) : 0;
      const schemeText = colMap.scheme !== undefined ? row[colMap.scheme] : '';
      const unitText = colMap.unit !== undefined ? row[colMap.unit] : '';
      const scheme = inferSchemeFromRow(schemeText, unitText, tarifRaw, meta.defaultScheme);
      const schemeMeta = COURSE_SCHEMES[scheme] || COURSE_SCHEMES.kredit_il;
      const tarif = tarifRaw > 0 ? Math.round(tarifRaw) : schemeMeta.defaultTarif;

      const durationRaw = colMap.duration !== undefined ? parseFlexNumber(row[colMap.duration]) : 0;
      const hasPesertaCell = colMap.peserta !== undefined && cleanCellText(row[colMap.peserta]) !== '';
      const pesertaRaw = colMap.peserta !== undefined ? parseFlexNumber(row[colMap.peserta]) : 0;
      const proposedRaw = colMap.proposedPrice !== undefined ? parseFlexNumber(row[colMap.proposedPrice]) : 0;
      const hargaCourseRaw = colMap.hargaCourse !== undefined ? parseFlexNumber(row[colMap.hargaCourse]) : 0;
      const ppnRaw = colMap.ppn !== undefined ? parseFlexNumber(row[colMap.ppn]) : 0;
      const dcRaw = colMap.directCost !== undefined ? parseFlexNumber(row[colMap.directCost]) : 0;

      // Skip banner/comment rows that have no numeric data at all
      const hasAnyNumeric = tarifRaw > 0 || durationRaw > 0 || pesertaRaw > 0 || proposedRaw > 0 || hargaCourseRaw > 0 || dcRaw > 0;
      if (!hasAnyNumeric) continue;

      let proposedPrice = Math.round(proposedRaw);
      if (proposedPrice <= 0 && ppnRaw > 0) proposedPrice = Math.floor(ppnRaw / 0.11);
      else if (proposedPrice <= 0 && hargaCourseRaw > 0) proposedPrice = Math.floor(hargaCourseRaw / 1.11);

      const duration = durationRaw > 0 ? durationRaw : meta.defaultDuration;
      let peserta = Math.max(0, Math.round(pesertaRaw));
      let hasPeserta = hasPesertaCell;
      const honorPph21Rate = colMap.honorPph21 !== undefined ? normalizePphRate(row[colMap.honorPph21]) : 5;
      const pph21Rate = colMap.pph21 !== undefined ? normalizePphRate(row[colMap.pph21]) : 5;

      const lecturerRaw = colMap.lecturer !== undefined ? cleanCellText(row[colMap.lecturer]) : '';
      let pkgName = colMap.pkgName !== undefined ? cleanCellText(row[colMap.pkgName]) : '';
      const allocRaw = colMap.alloc !== undefined ? normHeader(row[colMap.alloc]) : '';
      let allocMode = allocRaw.includes('sama') || allocRaw.includes('equal') ? 'equal' : 'duration';

      // Forward-fill merged cells for NDP package continuation rows
      if (colMap.pkgName !== undefined) {
        if (pkgName) {
          lastPkgName = pkgName;
          lastPkgFunding = funding;
          lastPkgPeserta = peserta;
          lastPkgHasPeserta = hasPeserta;
          lastPkgPrice = proposedPrice;
          lastPkgAlloc = allocMode;
        } else if (lastPkgName) {
          pkgName = lastPkgName;
          if (!fundingCell) funding = lastPkgFunding;
          if (!hasPeserta && lastPkgHasPeserta) { peserta = lastPkgPeserta; hasPeserta = true; }
          if (proposedPrice <= 0 && lastPkgPrice > 0) proposedPrice = lastPkgPrice;
          if (!allocRaw) allocMode = lastPkgAlloc;
        }
      }

      const directCost = dcRaw > 0 ? Math.round(dcRaw) : (funding === 'fs' ? dcFs : dcPaui);

      rawItems.push({
        pkgName,
        allocMode,
        funding,
        scheme,
        group,
        name: nameRaw,
        lecturer: lecturerRaw,
        faculty: facultyRaw,
        tarif,
        duration,
        peserta,
        hasPeserta,
        proposedPrice,
        directCost,
        honorPph21Rate,
        pph21Rate
      });
    }

    if (targetProgram === 'NDP') {
      const hasPackageCol = rawItems.some(x => x.pkgName);
      const pkgMap = new Map();
      const fb = ndpFallback || { name: 'NDP Import', peserta: 30, proposedPrice: 1500000, allocationMode: 'duration' };

      rawItems.forEach((it, i) => {
        const key = hasPackageCol ? (it.pkgName || 'NDP Paket 1') : (fb.name || 'NDP Import');
        if (!pkgMap.has(key)) {
          pkgMap.set(key, {
            id: `ndp_imp_${Date.now()}_${pkgMap.size + 1}`,
            name: key,
            peserta: hasPackageCol ? (it.hasPeserta ? it.peserta : 30) : Math.max(0, num(fb.peserta)),
            proposedPrice: hasPackageCol ? (it.proposedPrice > 0 ? it.proposedPrice : 1500000) : Math.max(0, num(fb.proposedPrice)),
            allocationMode: hasPackageCol ? it.allocMode : (fb.allocationMode === 'equal' ? 'equal' : 'duration'),
            courses: []
          });
        }
        const pkg = pkgMap.get(key);
        pkg.courses.push({
          id: `nc_imp_${Date.now()}_${i + 1}`,
          no: pkg.courses.length + 1,
          funding: it.funding,
          scheme: it.scheme,
          group: it.group,
          name: it.name,
          lecturer: it.lecturer,
          faculty: it.faculty,
          tarif: it.tarif,
          duration: it.duration,
          directCost: it.directCost,
          honorPph21Rate: it.honorPph21Rate,
          pph21Rate: it.pph21Rate
        });
      });

      return { kind: 'packages', hasPackageCol, packages: Array.from(pkgMap.values()), totalCourses: rawItems.length };
    }

    const courses = rawItems.map((it, i) => ({
      id: `${targetProgram.toLowerCase()}_imp_${Date.now()}_${i + 1}`,
      no: i + 1,
      funding: it.funding,
      scheme: it.scheme,
      group: it.group,
      name: it.name,
      lecturer: it.lecturer,
      faculty: it.faculty,
      tarif: it.tarif,
      peserta: it.peserta,
      duration: it.duration,
      proposedPrice: it.proposedPrice > 0 ? it.proposedPrice : 250000,
      directCost: it.directCost,
      honorPph21Rate: it.honorPph21Rate,
      pph21Rate: it.pph21Rate
    }));
    return { kind: 'courses', courses, totalCourses: courses.length };
  }

  function extractAutoMultiSheetImport(sheets, calc) {
    const ndpPkgMap = new Map();
    const byProgram = {
      PREU: { courses: [] },
      NDP: { packages: [] },
      OOC: { courses: [] }
    };
    const sheetSummary = [];
    let totalCourses = 0;

    sheets.forEach((sh, sIdx) => {
      const progId = guessProgramFromSheetName(sh.name);
      if (!progId) return;
      const res = extractProgramImport(sh.rows, progId, calc);
      if (!res || res.totalCourses === 0) return;

      totalCourses += res.totalCourses;
      if (progId === 'NDP' && res.kind === 'packages') {
        res.packages.forEach(pkg => {
          const key = pkg.name;
          if (!ndpPkgMap.has(key)) {
            ndpPkgMap.set(key, {
              ...pkg,
              id: `ndp_auto_${Date.now()}_${ndpPkgMap.size + 1}`,
              courses: []
            });
          }
          const targetPkg = ndpPkgMap.get(key);
          pkg.courses.forEach(c => {
            targetPkg.courses.push({
              ...c,
              id: `${targetPkg.id}_c${targetPkg.courses.length + 1}`,
              no: targetPkg.courses.length + 1
            });
          });
        });
        sheetSummary.push({ sheet: sh.name, program: progId, packages: res.packages.length, courses: res.totalCourses });
      } else if (res.kind === 'courses') {
        res.courses.forEach(c => {
          byProgram[progId].courses.push({
            ...c,
            id: `${progId.toLowerCase()}_auto_${Date.now()}_${sIdx}_${byProgram[progId].courses.length + 1}`,
            no: byProgram[progId].courses.length + 1
          });
        });
        sheetSummary.push({ sheet: sh.name, program: progId, packages: 0, courses: res.totalCourses });
      }
    });

    byProgram.NDP.packages = Array.from(ndpPkgMap.values());
    const matchedPrograms = ['PREU', 'NDP', 'OOC'].filter(p =>
      p === 'NDP' ? byProgram.NDP.packages.length > 0 : byProgram[p].courses.length > 0
    );
    return { kind: 'auto', byProgram, sheetSummary, totalCourses, matchedPrograms };
  }

  // Import modal runtime state
  let importExcelCtx = { fileName: '', sheets: [], sheetIdx: 0, parsed: null };

  function syncImportModalLabels() {
    const targetProg = document.getElementById('imp-target-program').value;
    document.getElementById('imp-template-prog').textContent = targetProg === 'AUTO' ? state.activeProgram : targetProg;
    document.getElementById('imp-confirm-prog').textContent = targetProg === 'AUTO' ? 'Semua Program Terdeteksi' : targetProg;
    const hintEl = document.getElementById('imp-template-cols-hint');
    if (hintEl) {
      if (targetProg === 'AUTO') {
        hintEl.textContent = 'Mode Otomatis: membaca seluruh sheet (PREU, NDP, OOC) sekaligus berdasarkan nama sheet & struktur kolom.';
      } else {
        hintEl.textContent = targetProg === 'NDP'
          ? 'Kolom NDP: Nama Paket NDP · Peserta Paket · Harga Diajukan Paket · Alokasi · No · Nama Course · Nama Dosen · F/S · Pendanaan · Jenis & Skema Tarif · Status · Tarif Honor · Lama · Direct Cost (Rp) · Tarif PPh 21 (Honor) · Tarif PPh 21 (Pencipta)'
          : `Kolom ${targetProg}: No · Nama Course · Nama Dosen · F/S · Pendanaan · Jenis & Skema Tarif · Status · Tarif Honor · Lama · Peserta · Harga Diajukan · Direct Cost (Rp) · Tarif PPh 21 (Honor) · Tarif PPh 21 (Pencipta)`;
      }
    }
  }

  function openImportExcelModal() {
    importExcelCtx = { fileName: '', sheets: [], sheetIdx: 0, parsed: null };
    document.getElementById('imp-target-program').value = state.activeProgram;
    document.getElementById('imp-mode').value = 'append';
    document.getElementById('input-import-excel').value = '';
    document.getElementById('imp-dropzone-title').textContent = 'Klik untuk pilih file Excel (.xlsx / .xls / .csv) atau seret ke sini';
    document.getElementById('imp-dropzone-sub').textContent = 'Otomatis mendeteksi kolom: Nama Course, Nama Dosen, F/S, Pendanaan (PAUI/F/S), Skema Tarif, Status, Tarif, Lama, Peserta, Harga Diajukan, Direct Cost, Tarif PPh 21 (Honor & Pencipta)';
    document.getElementById('imp-sheet-bar').style.display = 'none';
    document.getElementById('imp-ndp-fallback').style.display = 'none';
    document.getElementById('imp-preview-area').style.display = 'none';
    document.getElementById('btn-confirm-import-excel').disabled = true;
    syncImportModalLabels();
    document.getElementById('import-excel-modal').classList.remove('hidden');
  }

  function closeImportExcelModal() {
    document.getElementById('import-excel-modal').classList.add('hidden');
  }

  function refreshImportPreview() {
    syncImportModalLabels();
    if (!importExcelCtx.sheets.length) return;
    const targetProg = document.getElementById('imp-target-program').value;
    const sheetSel = document.getElementById('imp-sheet-select');
    const badge = document.getElementById('imp-summary-badge');
    const ndpBar = document.getElementById('imp-ndp-fallback');
    const prevArea = document.getElementById('imp-preview-area');
    const prevNote = document.getElementById('imp-preview-note');
    const prevWrap = document.getElementById('imp-preview-wrap');
    const confirmBtn = document.getElementById('btn-confirm-import-excel');

    if (sheetSel) sheetSel.disabled = targetProg === 'AUTO';

    if (targetProg === 'AUTO') {
      const autoRes = extractAutoMultiSheetImport(importExcelCtx.sheets, computeAll(state));
      importExcelCtx.parsed = autoRes;
      ndpBar.style.display = 'none';
      prevArea.style.display = 'block';
      if (autoRes.totalCourses === 0) {
        badge.className = 'badge badge-danger';
        badge.textContent = '0 sheet cocok';
        confirmBtn.disabled = true;
        prevNote.textContent = 'Tidak ditemukan sheet dengan nama PREU / NDP / OOC. Pilih Program Tujuan secara manual di atas.';
        prevWrap.innerHTML = `<div class="center text-muted" style="padding:18px;font-size:12px;">Pastikan nama sheet mengandung kata <strong>PREU</strong>, <strong>NDP</strong>, atau <strong>OOC</strong>, atau pilih program tujuan manual.</div>`;
        return;
      }
      confirmBtn.disabled = false;
      badge.className = 'badge badge-ok';
      const parts = [];
      if (autoRes.byProgram.PREU.courses.length) parts.push(`PREU: ${autoRes.byProgram.PREU.courses.length} course`);
      if (autoRes.byProgram.NDP.packages.length) parts.push(`NDP: ${autoRes.byProgram.NDP.packages.length} paket (${autoRes.byProgram.NDP.packages.reduce((s, p) => s + p.courses.length, 0)} course)`);
      if (autoRes.byProgram.OOC.courses.length) parts.push(`OOC: ${autoRes.byProgram.OOC.courses.length} course`);
      badge.textContent = `${autoRes.sheetSummary.length} sheet · ${autoRes.totalCourses} course`;
      prevNote.textContent = `Ringkasan multi-sheet otomatis — ${parts.join(' · ')}:`;
      const sumRows = autoRes.sheetSummary.map(s => `<tr>
        <td class="left" style="font-weight:600;">${esc(s.sheet)}</td>
        <td class="center"><span class="badge badge-ok">${s.program}</span></td>
        <td class="mono">${s.program === 'NDP' ? `${s.packages} paket` : '—'}</td>
        <td class="mono">${s.courses} course</td>
      </tr>`).join('');
      prevWrap.innerHTML = `<table class="fin-table"><thead><tr>
        <th class="left">Nama Sheet Excel</th><th class="center">Program Tujuan</th><th>Paket NDP</th><th>Jumlah Course</th>
      </tr></thead><tbody>${sumRows}</tbody></table>`;
      return;
    }

    const sheet = importExcelCtx.sheets[importExcelCtx.sheetIdx] || importExcelCtx.sheets[0];
    const ndpFallback = {
      name: document.getElementById('imp-ndp-pkg-name').value.trim() || sheet.name || 'NDP Import',
      peserta: num(document.getElementById('imp-ndp-pkg-peserta').value),
      proposedPrice: num(document.getElementById('imp-ndp-pkg-price').value),
      allocationMode: document.getElementById('imp-ndp-pkg-alloc').value
    };
    const res = extractProgramImport(sheet.rows, targetProg, computeAll(state), ndpFallback);
    importExcelCtx.parsed = res;

    ndpBar.style.display = (targetProg === 'NDP' && !res.hasPackageCol && res.totalCourses > 0) ? 'flex' : 'none';
    prevArea.style.display = 'block';

    if (res.totalCourses === 0) {
      badge.className = 'badge badge-danger';
      badge.textContent = '0 baris terdeteksi';
      confirmBtn.disabled = true;
      prevNote.textContent = `Tidak ditemukan baris course pada sheet "${sheet.name}". Pilih sheet lain atau gunakan tombol Unduh Template Excel (${targetProg}).`;
      prevWrap.innerHTML = `<div class="center text-muted" style="padding:18px;font-size:12px;">Pastikan tabel memiliki baris judul kolom seperti <strong>Nama Course</strong>, <strong>Nama Dosen</strong>, <strong>F/S</strong>, <strong>Pendanaan</strong>, <strong>Tarif Honor</strong>, <strong>Lama</strong>, <strong>Peserta</strong>, <strong>Harga Diajukan</strong>, dan <strong>Direct Cost</strong>.</div>`;
      return;
    }

    confirmBtn.disabled = false;
    badge.className = 'badge badge-ok';

    if (res.kind === 'packages') {
      const pauiC = res.packages.flatMap(p => p.courses).filter(c => c.funding === 'paui').length;
      const fsC = res.totalCourses - pauiC;
      badge.textContent = `${res.packages.length} paket NDP · ${res.totalCourses} course (${pauiC} PAUI, ${fsC} F/S)`;
      prevNote.textContent = `Pratinjau data dari sheet "${sheet.name}" yang akan dimasukkan ke program NDP:`;
      const rowsHtml = res.packages.flatMap(pkg => pkg.courses.map(c => {
        const sc = COURSE_SCHEMES[c.scheme] || COURSE_SCHEMES.kredit_il;
        return `<tr>
          <td class="left" style="font-weight:600;">${esc(pkg.name)}</td>
          <td class="mono">${fmtInt.format(pkg.peserta)} org</td>
          <td class="mono">${rp(pkg.proposedPrice)}</td>
          <td class="left">${esc(c.name)}</td>
          <td class="left">${esc(c.lecturer || '—')}</td>
          <td class="left">${esc(c.faculty || '—')}</td>
          <td class="center"><span class="badge ${c.funding === 'fs' ? 'badge-ok' : 'badge-neutral'}">${c.funding.toUpperCase()}</span></td>
          <td class="left">${esc(sc.label)}</td>
          <td class="mono">${rp(c.tarif)}</td>
          <td class="mono">${c.duration} ${sc.unit}</td>
          <td class="mono">${rp(c.directCost)}</td>
          <td class="center mono">${c.honorPph21Rate}%</td>
          <td class="center mono">${c.pph21Rate}%</td>
        </tr>`;
      })).join('');
      prevWrap.innerHTML = `<table class="fin-table"><thead><tr>
        <th class="left">Paket NDP</th><th>Peserta</th><th>Harga Paket</th><th class="left">Nama Course</th><th class="left">Nama Dosen</th><th class="left">F/S</th><th class="center">Pendanaan</th><th class="left">Skema Tarif</th><th>Tarif</th><th>Lama</th><th>Direct Cost</th><th class="center">PPh 21 Honor</th><th class="center">PPh 21 Pencipta</th>
      </tr></thead><tbody>${rowsHtml}</tbody></table>`;
    } else {
      const pauiC = res.courses.filter(c => c.funding === 'paui').length;
      const fsC = res.courses.length - pauiC;
      badge.textContent = `${res.courses.length} course (${pauiC} PAUI, ${fsC} F/S)`;
      prevNote.textContent = `Pratinjau data dari sheet "${sheet.name}" yang akan dimasukkan ke program ${targetProg}:`;
      const rowsHtml = res.courses.map((c, i) => {
        const sc = COURSE_SCHEMES[c.scheme] || COURSE_SCHEMES.kredit_il;
        return `<tr>
          <td class="center mono text-muted">${i + 1}</td>
          <td class="left" style="font-weight:600;">${esc(c.name)}</td>
          <td class="left">${esc(c.lecturer || '—')}</td>
          <td class="left">${esc(c.faculty || '—')}</td>
          <td class="center"><span class="badge ${c.funding === 'fs' ? 'badge-ok' : 'badge-neutral'}">${c.funding.toUpperCase()}</span></td>
          <td class="left">${esc(sc.label)}</td>
          <td class="center">${esc(c.group)}</td>
          <td class="mono">${rp(c.tarif)}</td>
          <td class="mono">${c.duration} ${sc.unit}</td>
          <td class="mono">${fmtInt.format(c.peserta)}</td>
          <td class="mono">${rp(c.proposedPrice)}</td>
          <td class="mono">${rp(c.directCost)}</td>
          <td class="center mono">${c.honorPph21Rate}%</td>
          <td class="center mono">${c.pph21Rate}%</td>
        </tr>`;
      }).join('');
      prevWrap.innerHTML = `<table class="fin-table"><thead><tr>
        <th class="center">No</th><th class="left">Nama Course</th><th class="left">Nama Dosen</th><th class="left">F/S</th><th class="center">Pendanaan</th><th class="left">Skema Tarif</th><th class="center">Status</th><th>Tarif</th><th>Lama</th><th>Peserta</th><th>Harga Diajukan</th><th>Direct Cost</th><th class="center">PPh 21 Honor</th><th class="center">PPh 21 Pencipta</th>
      </tr></thead><tbody>${rowsHtml}</tbody></table>`;
    }
  }

  async function handleImportExcelFile(file) {
    if (!file) return;
    try {
      const sheets = await parseSpreadsheetFile(file);
      if (!sheets.length) throw new Error('File Excel kosong atau tidak memiliki sheet data');
      const calc = computeAll(state);
      const matchedSheetProgs = new Set(sheets.map(sh => guessProgramFromSheetName(sh.name)).filter(Boolean));
      if (sheets.length > 1 && matchedSheetProgs.size >= 2) {
        document.getElementById('imp-target-program').value = 'AUTO';
        document.getElementById('imp-mode').value = 'replace';
      }
      const targetProg = document.getElementById('imp-target-program').value;
      const probeProg = targetProg === 'AUTO' ? state.activeProgram : targetProg;
      // Pick best sheet: match program code first, else sheet with most detected rows
      let bestIdx = 0;
      let bestScore = -1;
      sheets.forEach((sh, idx) => {
        const probe = extractProgramImport(sh.rows, probeProg, calc);
        const nameMatch = sh.name.toLowerCase().includes(probeProg.toLowerCase()) ? 1000 : 0;
        const score = probe.totalCourses > 0 ? (probe.totalCourses + nameMatch) : -1;
        if (score > bestScore) { bestScore = score; bestIdx = idx; }
      });

      importExcelCtx = { fileName: file.name, sheets, sheetIdx: bestIdx, parsed: null };
      document.getElementById('imp-dropzone-title').textContent = `File terpilih: ${file.name}`;
      document.getElementById('imp-dropzone-sub').textContent = `${sheets.length} sheet terbaca — klik area ini jika ingin mengganti file`;
      const sheetSel = document.getElementById('imp-sheet-select');
      sheetSel.innerHTML = sheets.map((sh, i) => `<option value="${i}" ${i === bestIdx ? 'selected' : ''}>${esc(sh.name)} (${sh.rows.length} baris)</option>`).join('');
      document.getElementById('imp-sheet-bar').style.display = 'block';
      document.getElementById('imp-ndp-pkg-name').value = sheets[bestIdx].name || 'NDP Import';
      refreshImportPreview();
    } catch (err) {
      showToast(`Gagal membaca Excel: ${err.message || 'format file tidak sesuai'}`);
    }
  }

  function applyImportedExcelData() {
    const res = importExcelCtx.parsed;
    if (!res || res.totalCourses === 0) return;
    const targetProg = document.getElementById('imp-target-program').value;
    const mode = document.getElementById('imp-mode').value;

    if (targetProg === 'AUTO' && res.kind === 'auto') {
      if (res.byProgram.PREU.courses.length) {
        const bk = state.programs.PREU;
        if (mode === 'replace') bk.courses = res.byProgram.PREU.courses.map((c, idx) => ({ ...c, no: idx + 1 }));
        else { let n = nextCourseNumber(bk); res.byProgram.PREU.courses.forEach(c => bk.courses.push({ ...c, no: n++ })); }
      }
      if (res.byProgram.NDP.packages.length) {
        const bk = state.programs.NDP;
        if (mode === 'replace') bk.packages = res.byProgram.NDP.packages;
        else bk.packages.push(...res.byProgram.NDP.packages);
      }
      if (res.byProgram.OOC.courses.length) {
        const bk = state.programs.OOC;
        if (mode === 'replace') bk.courses = res.byProgram.OOC.courses.map((c, idx) => ({ ...c, no: idx + 1 }));
        else { let n = nextCourseNumber(bk); res.byProgram.OOC.courses.forEach(c => bk.courses.push({ ...c, no: n++ })); }
      }
      if (res.matchedPrograms.length && !res.matchedPrograms.includes(state.activeProgram)) {
        state.activeProgram = res.matchedPrograms[0];
      }
      state.courseFilter = 'all';
      state.courseSearch = '';
      saveState();
      closeImportExcelModal();
      renderProgramFull(computeAll(state));
      showToast(`Import otomatis selesai: ${res.totalCourses} course dimasukkan ke ${res.matchedPrograms.join(', ')}`);
      return;
    }

    const bucket = state.programs[targetProg];

    if (targetProg === 'NDP' && res.kind === 'packages') {
      if (mode === 'replace') bucket.packages = res.packages;
      else bucket.packages.push(...res.packages);
    } else if (res.kind === 'courses') {
      if (mode === 'replace') {
        bucket.courses = res.courses.map((c, idx) => ({ ...c, no: idx + 1 }));
      } else {
        let nextN = nextCourseNumber(bucket);
        res.courses.forEach(c => {
          bucket.courses.push({ ...c, no: nextN++ });
        });
      }
    }

    state.activeProgram = targetProg;
    state.courseFilter = 'all';
    state.courseSearch = '';
    saveState();
    closeImportExcelModal();
    renderProgramFull(computeAll(state));
    const msg = res.kind === 'packages'
      ? `${res.packages.length} paket NDP (${res.totalCourses} course) berhasil dimasukkan ke kalkulator`
      : `${res.totalCourses} course berhasil dimasukkan ke program ${targetProg}`;
    showToast(msg);
  }

  // =========================================================================
  // UI STATE & NAVIGATION
  // =========================================================================
  function updateHeaderModeUI() {
    const isCorr = state.formulaMode === 'corrected';
    document.getElementById('btn-mode-corrected').classList.toggle('active', isCorr);
    document.getElementById('btn-mode-excel').classList.toggle('active', !isCorr);
    const badge = document.getElementById('mode-badge');
    badge.textContent = isCorr ? 'Mode: Terkoreksi' : 'Mode: Excel Asli';
    badge.className = isCorr ? 'badge badge-ok' : 'badge badge-warn';
  }

  function setActiveTab(tabId) {
    state.activeTab = tabId;
    saveState();
    document.querySelectorAll('[role="tab"]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tabId)));
    ['program', 'unitcost', 'operasional', 'biayauser'].forEach(id => {
      document.getElementById(`panel-${id}`).classList.toggle('hidden', id !== tabId);
    });
    const calc = computeAll(state);
    if (tabId === 'program') renderProgramFull(calc);
    else if (tabId === 'unitcost') renderUnitCostFull(calc);
    else if (tabId === 'operasional') renderOperasionalFull(calc);
    else if (tabId === 'biayauser') renderBiayaUserFull(calc);
  }

  function selectProgram(progId) {
    state.activeProgram = progId;
    state.courseSearch = '';
    state.courseFilter = 'all';
    saveState();
    const meta = getActiveMeta();
    document.getElementById('qa-scheme').value = meta.defaultScheme;
    document.getElementById('qa-duration').value = meta.defaultDuration;
    renderProgramFull(computeAll(state));
    showToast(`Beralih ke program ${meta.fullName}`);
  }

  function renderAll() {
    updateHeaderModeUI();
    const calc = computeAll(state);
    renderProgramFull(calc);
    renderUnitCostFull(calc);
    renderOperasionalFull(calc);
    renderBiayaUserFull(calc);
    document.querySelectorAll('[role="tab"]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === state.activeTab)));
    ['program', 'unitcost', 'operasional', 'biayauser'].forEach(id => {
      document.getElementById(`panel-${id}`).classList.toggle('hidden', id !== state.activeTab);
    });
  }

  function closeExportMenu() {
    const m = document.getElementById('export-menu');
    if (m) m.classList.remove('open');
    const b = document.getElementById('btn-export-menu');
    if (b) b.setAttribute('aria-expanded', 'false');
  }

  function nextCourseNumber(bucket) {
    const nums = (bucket.courses || []).map(c => num(c.no));
    return nums.length ? Math.max(...nums) + 1 : 1;
  }

  // =========================================================================
  // EVENTS
  // =========================================================================
  document.addEventListener('click', e => {
    const exportBtn = e.target.closest('#btn-export-menu');
    if (exportBtn) {
      const menu = document.getElementById('export-menu');
      const isOpen = menu.classList.toggle('open');
      exportBtn.setAttribute('aria-expanded', String(isOpen));
      return;
    }
    if (!e.target.closest('.dropdown')) closeExportMenu();

    const tabBtn = e.target.closest('[role="tab"]');
    if (tabBtn) { setActiveTab(tabBtn.dataset.tab); return; }

    const progBtn = e.target.closest('[data-select-program]');
    if (progBtn) { selectProgram(progBtn.dataset.selectProgram); return; }

    const pill = e.target.closest('.filter-pill');
    if (pill) {
      state.courseFilter = pill.dataset.filter;
      saveState();
      renderProgramFull(computeAll(state));
      return;
    }

    if (e.target.closest('#btn-toggle-add-form')) {
      const card = document.getElementById('quick-add-card');
      const opening = card.style.display === 'none';
      card.style.display = opening ? 'block' : 'none';
      if (opening) {
        const meta = getActiveMeta();
        document.getElementById('qa-scheme').value = meta.defaultScheme;
        document.getElementById('qa-duration').value = meta.defaultDuration;
        updateQuickAddPreview();
        document.getElementById('qa-name').focus();
      }
      return;
    }
    if (e.target.closest('#btn-close-add-form')) {
      document.getElementById('quick-add-card').style.display = 'none';
      return;
    }
    if (e.target.closest('#btn-submit-add-course')) {
      const bucket = getActiveBucket();
      const funding = document.getElementById('qa-funding').value === 'fs' ? 'fs' : 'paui';
      const schemeKey = document.getElementById('qa-scheme').value;
      const scheme = COURSE_SCHEMES[schemeKey] || COURSE_SCHEMES.kredit_il;
      const nameRaw = document.getElementById('qa-name').value.trim();
      const lectEl = document.getElementById('qa-lecturer');
      const lecturerRaw = lectEl ? lectEl.value.trim() : '';
      const facEl = document.getElementById('qa-faculty');
      const facultyRaw = facEl ? facEl.value.trim() : '';
      const newCourse = {
        id: state.activeProgram.toLowerCase() + '_' + Date.now(),
        no: nextCourseNumber(bucket),
        funding,
        scheme: schemeKey,
        group: document.getElementById('qa-status').value,
        name: nameRaw || `${state.activeProgram} Course Baru`,
        lecturer: lecturerRaw,
        faculty: facultyRaw,
        tarif: scheme.defaultTarif,
        peserta: Math.max(0, num(document.getElementById('qa-peserta').value)),
        duration: Math.max(0, num(document.getElementById('qa-duration').value)),
        proposedPrice: Math.max(0, num(document.getElementById('qa-proposed-price').value)),
        directCost: Math.max(0, num(document.getElementById('qa-direct-cost').value)),
        honorPph21Rate: 5,
        pph21Rate: 5
      };
      bucket.courses.push(newCourse);
      state.courseFilter = 'all';
      state.courseSearch = '';
      saveState();
      document.getElementById('qa-name').value = '';
      if (lectEl) lectEl.value = '';
      if (facEl) facEl.value = '';
      renderProgramFull(computeAll(state));
      showToast(`Course ditambahkan ke ${state.activeProgram} (${funding.toUpperCase()})`);
      return;
    }

    if (e.target.closest('#btn-theme')) {
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(cur === 'dark' ? 'light' : 'dark');
      return;
    }

    if (e.target.closest('#btn-mode-corrected')) {
      state.formulaMode = 'corrected';
      saveState();
      renderAll();
      showToast('Mode Rumus Terkoreksi aktif');
      return;
    }
    if (e.target.closest('#btn-mode-excel')) {
      state.formulaMode = 'excel';
      saveState();
      renderAll();
      showToast('Mode Sesuai Excel Asli aktif');
      return;
    }

    if (e.target.closest('#btn-open-summary-all')) {
      renderSummaryAllModal(computeAll(state));
      document.getElementById('summary-all-modal').classList.remove('hidden');
      return;
    }
    if (e.target.closest('#btn-close-summary-all') || e.target.id === 'summary-all-modal') {
      document.getElementById('summary-all-modal').classList.add('hidden');
      return;
    }

    if (e.target.closest('#btn-open-audit')) {
      document.getElementById('audit-modal').classList.remove('hidden');
      return;
    }
    if (e.target.closest('#btn-close-audit') || e.target.id === 'audit-modal') {
      document.getElementById('audit-modal').classList.add('hidden');
      return;
    }

    if (e.target.closest('#btn-export-excel')) { closeExportMenu(); exportExcelMultiSheet(); return; }
    if (e.target.closest('#btn-export-csv')) { closeExportMenu(); exportCSV(); return; }
    if (e.target.closest('#btn-export-json')) { closeExportMenu(); exportJSON(); return; }
    if (e.target.closest('#btn-print-pdf')) { closeExportMenu(); window.print(); return; }
    if (e.target.closest('#btn-import-json')) {
      closeExportMenu();
      document.getElementById('input-import-json').click();
      return;
    }
    if (e.target.closest('#btn-reset')) {
      closeExportMenu();
      state = getDefaultState();
      saveState();
      renderAll();
      showToast('Seluruh data dikembalikan ke nilai awal Excel');
      return;
    }

    if (e.target.closest('#btn-add-course-row')) {
      const bucket = getActiveBucket();
      const meta = getActiveMeta();
      const scheme = COURSE_SCHEMES[meta.defaultScheme];
      const calc = computeAll(state);
      const defaultDc = calc.unitCost.directCostPresets[1]
        ? calc.unitCost.directCostPresets[1].value
        : 2044167;

      bucket.courses.push({
        id: state.activeProgram.toLowerCase() + '_' + Date.now(),
        no: nextCourseNumber(bucket),
        funding: 'paui',
        scheme: scheme.code,
        group: 'Baru',
        name: `${state.activeProgram} Course Baru`,
        lecturer: '',
        faculty: '',
        tarif: scheme.defaultTarif,
        peserta: 30,
        duration: meta.defaultDuration,
        proposedPrice: 250000,
        directCost: defaultDc,
        honorPph21Rate: 5,
        pph21Rate: 5
      });
      state.courseFilter = 'all';
      state.courseSearch = '';
      saveState();
      renderProgramFull(computeAll(state));
      showToast(`Baris baru ditambahkan ke ${state.activeProgram}`);
      return;
    }

    const delCourse = e.target.closest('[data-delete-course]');
    if (delCourse) {
      const bucket = getActiveBucket();
      bucket.courses.splice(Number(delCourse.dataset.deleteCourse), 1);
      saveState();
      renderProgramFull(computeAll(state));
      return;
    }

    if (e.target.closest('#btn-add-uc-program')) {
      const id = 'uc_custom_' + Date.now();
      const opKeys = Object.keys(state.operasional.programs);
      const latestOpKey = opKeys[opKeys.length - 1] || 'id2026';
      const customCount = state.unitCost.programs.filter(p => !['en', 'id2025', 'preu2026'].includes(p.id)).length + 1;
      state.unitCost.programs.push({
        id,
        name: customCount === 1 ? 'Unit Cost NDP / OOC' : `Unit Cost Baru ${customCount}`,
        funding: 5000000,
        usefulYears: 3,
        opKey: latestOpKey
      });
      saveState();
      renderUnitCostFull(computeAll(state));
      const ti = document.querySelector(`[data-uc-title="${id}"]`);
      if (ti) { ti.focus(); ti.select(); }
      showToast('Kartu Unit Cost baru ditambahkan');
      return;
    }
    const delUcProg = e.target.closest('[data-delete-uc-program]');
    if (delUcProg) {
      state.unitCost.programs.splice(Number(delUcProg.dataset.deleteUcProgram), 1);
      saveState();
      renderUnitCostFull(computeAll(state));
      showToast('Kartu Unit Cost dihapus');
      return;
    }

    if (e.target.closest('#btn-add-op-program')) {
      const key = 'custom_' + Date.now();
      const customCount = Object.keys(state.operasional.programs).filter(k => !['en', 'id2025', 'id2026'].includes(k)).length + 1;
      const newName = customCount === 1 ? 'Kegiatan NDP / OOC' : `Kegiatan Baru ${customCount}`;
      state.operasional.programs[key] = {
        name: newName,
        items: [
          { id: `${key}_b`, name: 'B. Maintenance & update minor', hours: 5, manualCost: null },
          { id: `${key}_c`, name: 'C. Quality Control', hours: 3, manualCost: null },
          { id: `${key}_d`, name: 'D. Admin LMS', hours: 2, manualCost: null }
        ]
      };
      // Automatically create a matching linked Unit Cost card in Tab 2
      state.unitCost.programs.push({
        id: `uc_${key}`,
        name: newName,
        funding: 5000000,
        usefulYears: 3,
        opKey: key
      });
      saveState();
      renderOperasionalFull(computeAll(state));
      const titleInput = document.querySelector(`[data-op-title="${key}"]`);
      if (titleInput) { titleInput.focus(); titleInput.select(); }
      showToast('Kartu kegiatan baru ditambahkan (otomatis masuk ke Tab Unit Cost)');
      return;
    }
    const delOpProg = e.target.closest('[data-delete-op-program]');
    if (delOpProg) {
      const key = delOpProg.dataset.deleteOpProgram;
      delete state.operasional.programs[key];
      // Clean up auto-linked Unit Cost card and detach any other reference
      state.unitCost.programs = state.unitCost.programs
        .filter(p => p.id !== `uc_${key}`)
        .map(p => (p.opKey === key ? { ...p, opKey: 'none' } : p));
      saveState();
      renderOperasionalFull(computeAll(state));
      showToast('Kartu kegiatan operasional & tautan Unit Cost dihapus');
      return;
    }
    const addOpItem = e.target.closest('[data-add-op-item]');
    if (addOpItem) {
      const key = addOpItem.dataset.addOpItem;
      state.operasional.programs[key].items.push({
        id: `${key}_${Date.now()}`,
        name: 'Aktivitas Baru',
        hours: 1,
        manualCost: null
      });
      saveState();
      renderOperasionalFull(computeAll(state));
      showToast('Aktivitas operasional baru ditambahkan');
      return;
    }
    const delOpItem = e.target.closest('[data-delete-op-item]');
    if (delOpItem) {
      const [key, idxStr] = delOpItem.dataset.deleteOpItem.split(':');
      state.operasional.programs[key].items.splice(Number(idxStr), 1);
      saveState();
      renderOperasionalFull(computeAll(state));
      return;
    }
    const resetOpItem = e.target.closest('[data-op-reset]');
    if (resetOpItem) {
      const [key, idxStr] = resetOpItem.dataset.opReset.split(':');
      const it = state.operasional.programs[key].items[Number(idxStr)];
      if (it) {
        it.manualCost = null;
        saveState();
        updateOperasionalReadouts(computeAll(state));
        showToast('Biaya dikembalikan ke otomatis (Jam × Tarif/jam)');
      }
      return;
    }

    if (e.target.closest('#btn-add-license')) {
      state.biayaUser.licenses.push({ id: 'l' + Date.now(), name: 'Lisensi Baru', totalPrice: 100000000, paidCount: 1000, freeCount: 0 });
      saveState();
      renderBiayaUserFull(computeAll(state));
      return;
    }
    const delLic = e.target.closest('[data-delete-license]');
    if (delLic) {
      state.biayaUser.licenses.splice(Number(delLic.dataset.deleteLicense), 1);
      saveState();
      renderBiayaUserFull(computeAll(state));
      return;
    }
    if (e.target.closest('#btn-add-isp')) {
      state.biayaUser.isps.push({ id: 'i' + Date.now(), name: 'ISP Baru', totalPrice: 1000000000, students: 53400, staff: 6000 });
      saveState();
      renderBiayaUserFull(computeAll(state));
      return;
    }
    const delIsp = e.target.closest('[data-delete-isp]');
    if (delIsp) {
      state.biayaUser.isps.splice(Number(delIsp.dataset.deleteIsp), 1);
      saveState();
      renderBiayaUserFull(computeAll(state));
      return;
    }

    if (e.target.closest('#btn-add-ndp-package')) {
      const pkgs = state.programs.NDP.packages;
      const calc = computeAll(state);
      const dcPaui = calc.unitCost.directCostPresets[1] ? calc.unitCost.directCostPresets[1].value : 2044167;
      const dcFs = calc.unitCost.directCostPresets[2] ? calc.unitCost.directCostPresets[2].value : 377500;
      const id = 'ndp_pkg_' + Date.now();
      pkgs.push({
        id,
        name: `NDP Paket ${pkgs.length + 1}`,
        peserta: 30,
        proposedPrice: 1500000,
        allocationMode: 'duration',
        courses: [
          { id: `${id}_c1`, no: 1, funding: 'paui', scheme: 'kredit_il', group: 'Baru', name: 'Course 1 (Pendanaan PAUI)', lecturer: '', faculty: '', tarif: 500000, duration: 2, directCost: dcPaui, honorPph21Rate: 5, pph21Rate: 5 },
          { id: `${id}_c2`, no: 2, funding: 'paui', scheme: 'kredit_il', group: 'Baru', name: 'Course 2 (Pendanaan PAUI)', lecturer: '', faculty: '', tarif: 500000, duration: 2, directCost: dcPaui, honorPph21Rate: 5, pph21Rate: 5 },
          { id: `${id}_c3`, no: 3, funding: 'fs',   scheme: 'kredit_il', group: 'Baru', name: 'Course 3 (Pendanaan F/S)',  lecturer: '', faculty: '', tarif: 500000, duration: 2, directCost: dcFs,   honorPph21Rate: 5, pph21Rate: 5 }
        ]
      });
      saveState();
      renderProgramFull(computeAll(state));
      const ti = document.querySelector(`[data-ndp-pkg-title="${id}"]`);
      if (ti) { ti.focus(); ti.select(); }
      showToast('Paket NDP baru ditambahkan (3 course, 30 peserta)');
      return;
    }
    const delNdpPkg = e.target.closest('[data-delete-ndp-package]');
    if (delNdpPkg) {
      state.programs.NDP.packages.splice(Number(delNdpPkg.dataset.deleteNdpPackage), 1);
      saveState();
      renderProgramFull(computeAll(state));
      showToast('Paket NDP dihapus');
      return;
    }
    const addNdpCourse = e.target.closest('[data-add-ndp-course]');
    if (addNdpCourse) {
      const pkg = state.programs.NDP.packages[Number(addNdpCourse.dataset.addNdpCourse)];
      if (pkg) {
        const calc = computeAll(state);
        const dcPaui = calc.unitCost.directCostPresets[1] ? calc.unitCost.directCostPresets[1].value : 2044167;
        pkg.courses.push({
          id: 'nc_' + Date.now(),
          no: pkg.courses.length + 1,
          funding: 'paui',
          scheme: 'kredit_il',
          group: 'Baru',
          name: `Course ${pkg.courses.length + 1}`,
          lecturer: '',
          faculty: '',
          tarif: 500000,
          duration: 2,
          directCost: dcPaui,
          honorPph21Rate: 5,
          pph21Rate: 5
        });
        saveState();
        renderProgramFull(computeAll(state));
        showToast(`Course ditambahkan ke ${pkg.name}`);
      }
      return;
    }
    const delNdpCourse = e.target.closest('[data-delete-ndp-course]');
    if (delNdpCourse) {
      const [pkgIdxStr, cIdxStr] = delNdpCourse.dataset.deleteNdpCourse.split(':');
      const pkg = state.programs.NDP.packages[Number(pkgIdxStr)];
      if (pkg) {
        pkg.courses.splice(Number(cIdxStr), 1);
        saveState();
        renderProgramFull(computeAll(state));
      }
    }
  });

  document.addEventListener('change', e => {
    const t = e.target;

    if (t.dataset.action === 'ndp-pkg-alloc') {
      const pkg = state.programs.NDP.packages[Number(t.dataset.pkg)];
      if (pkg) {
        pkg.allocationMode = t.value;
        saveState();
        updateProgramComputedCells(computeAll(state));
      }
      return;
    }
    if (t.dataset.action === 'ndp-course-funding') {
      const pkg = state.programs.NDP.packages[Number(t.dataset.pkg)];
      const c = pkg && pkg.courses[Number(t.dataset.idx)];
      if (c) {
        const calc = computeAll(state);
        const dcPaui = calc.unitCost.directCostPresets[1] ? calc.unitCost.directCostPresets[1].value : 2044167;
        const dcFs = calc.unitCost.directCostPresets[2] ? calc.unitCost.directCostPresets[2].value : 377500;
        c.funding = t.value === 'fs' ? 'fs' : 'paui';
        if (c.funding === 'fs' && Math.round(num(c.directCost)) === Math.round(dcPaui)) c.directCost = dcFs;
        else if (c.funding === 'paui' && Math.round(num(c.directCost)) === Math.round(dcFs)) c.directCost = dcPaui;
        saveState();
        const dcInput = document.querySelector(`[data-ndp-dc="${pkg.id}-${c.id}"]`);
        if (dcInput) dcInput.value = Math.round(c.directCost);
        updateProgramComputedCells(computeAll(state));
        const sp = state.programs.NDP.splits[c.funding];
        showToast(`Pendanaan course diubah ke ${c.funding.toUpperCase()} (${sp.ui}/${sp.creator}/${sp.fs})`);
      }
      return;
    }
    if (t.dataset.action === 'ndp-course-scheme') {
      const pkg = state.programs.NDP.packages[Number(t.dataset.pkg)];
      const c = pkg && pkg.courses[Number(t.dataset.idx)];
      if (c) {
        const sc = COURSE_SCHEMES[t.value] || COURSE_SCHEMES.kredit_il;
        c.scheme = sc.code;
        c.tarif = sc.defaultTarif;
        saveState();
        const ti = document.querySelector(`[data-ndp-tarif="${pkg.id}-${c.id}"]`);
        if (ti) ti.value = sc.defaultTarif;
        updateProgramComputedCells(computeAll(state));
        showToast(`Tarif otomatis: ${rp(sc.defaultTarif)} / ${sc.unit}`);
      }
      return;
    }
    if (t.dataset.action === 'ndp-course-status') {
      const pkg = state.programs.NDP.packages[Number(t.dataset.pkg)];
      const c = pkg && pkg.courses[Number(t.dataset.idx)];
      if (c) { c.group = t.value; saveState(); }
      return;
    }
    if (t.dataset.action === 'ndp-course-honor-pph21') {
      const pkg = state.programs.NDP.packages[Number(t.dataset.pkg)];
      const c = pkg && pkg.courses[Number(t.dataset.idx)];
      if (c) {
        c.honorPph21Rate = num(t.value);
        saveState();
        updateProgramComputedCells(computeAll(state));
      }
      return;
    }
    if (t.dataset.action === 'ndp-course-pph21') {
      const pkg = state.programs.NDP.packages[Number(t.dataset.pkg)];
      const c = pkg && pkg.courses[Number(t.dataset.idx)];
      if (c) {
        c.pph21Rate = num(t.value);
        saveState();
        updateProgramComputedCells(computeAll(state));
      }
      return;
    }

    if (t.dataset.action === 'uc-opkey') {
      const idx = Number(t.dataset.idx);
      state.unitCost.programs[idx].opKey = t.value;
      saveState();
      renderUnitCostFull(computeAll(state));
      return;
    }

    if (t.id === 'rounding-rule') {
      state.roundingRule = t.value;
      saveState();
      updateProgramComputedCells(computeAll(state));
      return;
    }

    if (t.id === 'qa-direct-preset') {
      const opt = t.options[t.selectedIndex];
      if (opt && opt.dataset.amount !== '') {
        document.getElementById('qa-direct-cost').value = opt.dataset.amount;
      }
      updateQuickAddPreview();
      return;
    }

    if (t.id === 'qa-scheme' || t.id === 'qa-funding' || t.id === 'qa-status') {
      if (t.id === 'qa-scheme') {
        const sc = COURSE_SCHEMES[t.value];
        if (sc) document.getElementById('qa-duration').value = sc.unit === 'SKS' ? 2 : 10;
      }
      updateQuickAddPreview();
      return;
    }

    if (t.dataset.action === 'course-funding') {
      const bucket = getActiveBucket();
      const c = bucket.courses[Number(t.dataset.idx)];
      if (c) {
        const calc = computeAll(state);
        const dcPaui = calc.unitCost.directCostPresets[1] ? calc.unitCost.directCostPresets[1].value : 2044167;
        const dcFs = calc.unitCost.directCostPresets[2] ? calc.unitCost.directCostPresets[2].value : 377500;
        c.funding = t.value === 'fs' ? 'fs' : 'paui';
        if (c.funding === 'fs' && Math.round(num(c.directCost)) === Math.round(dcPaui)) c.directCost = dcFs;
        else if (c.funding === 'paui' && Math.round(num(c.directCost)) === Math.round(dcFs)) c.directCost = dcPaui;
        saveState();
        const dcInput = document.querySelector(`[data-dc-input="${c.id}"]`);
        if (dcInput) dcInput.value = Math.round(c.directCost);
        updateProgramComputedCells(computeAll(state));
        const sp = bucket.splits[c.funding];
        showToast(`Pendanaan diubah ke ${c.funding.toUpperCase()} (${sp.ui}/${sp.creator}/${sp.fs})`);
      }
      return;
    }

    if (t.dataset.action === 'course-scheme') {
      const bucket = getActiveBucket();
      const idx = Number(t.dataset.idx);
      const c = bucket.courses[idx];
      if (c) {
        const sc = COURSE_SCHEMES[t.value] || COURSE_SCHEMES.kredit_il;
        c.scheme = sc.code;
        c.tarif = sc.defaultTarif;
        saveState();
        const tarifInput = document.querySelector(`[data-tarif-input="${c.id}"]`);
        if (tarifInput) tarifInput.value = sc.defaultTarif;
        updateProgramComputedCells(computeAll(state));
        showToast(`Tarif otomatis diatur ke ${rp(sc.defaultTarif)} / ${sc.unit}`);
      }
      return;
    }

    if (t.dataset.action === 'course-honor-pph21') {
      const bucket = getActiveBucket();
      const c = bucket.courses[Number(t.dataset.idx)];
      if (c) {
        c.honorPph21Rate = num(t.value);
        saveState();
        updateProgramComputedCells(computeAll(state));
      }
      return;
    }

    if (t.dataset.action === 'course-pph21') {
      const bucket = getActiveBucket();
      const c = bucket.courses[Number(t.dataset.idx)];
      if (c) {
        c.pph21Rate = num(t.value);
        saveState();
        updateProgramComputedCells(computeAll(state));
      }
      return;
    }

    if (t.dataset.action === 'course-select') {
      const bucket = getActiveBucket();
      const c = bucket.courses[Number(t.dataset.idx)];
      if (c) {
        c[t.dataset.field] = t.value;
        saveState();
        renderProgramFull(computeAll(state));
      }
      return;
    }

    if (t.id === 'input-import-json' && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const nextState = parsed.state || parsed;
          if (!nextState.programs || !nextState.biayaUser) throw new Error('Format JSON tidak valid');
          const def = getDefaultState();
          state = { ...def, ...nextState, operasional: normalizeOperasional(nextState.operasional, def.operasional) };
          for (const pm of PROGRAMS_META) {
            if (pm.id === 'NDP') {
              if (!state.programs.NDP || !Array.isArray(state.programs.NDP.packages)) {
                state.programs.NDP = def.programs.NDP;
              }
            } else {
              state.programs[pm.id] = normalizeProgramBucket(state.programs[pm.id], def.programs[pm.id]);
            }
          }
          if (!PROGRAMS_META.some(pm => pm.id === state.activeProgram)) state.activeProgram = 'PREU';
          saveState();
          renderAll();
          showToast('Data backup JSON berhasil dimuat');
        } catch {
          showToast('Gagal memuat JSON: format file tidak sesuai');
        }
        t.value = '';
      };
      reader.readAsText(t.files[0]);
    }
  });

  document.addEventListener('input', e => {
    const t = e.target;

    if (t.dataset.action === 'ndp-pkg') {
      const pkg = state.programs.NDP.packages[Number(t.dataset.pkg)];
      if (pkg) {
        const f = t.dataset.field;
        pkg[f] = f === 'name' ? t.value : Math.max(0, num(t.value));
        saveState();
        updateProgramComputedCells(computeAll(state));
      }
      return;
    }
    if (t.dataset.action === 'ndp-course') {
      const pkg = state.programs.NDP.packages[Number(t.dataset.pkg)];
      const c = pkg && pkg.courses[Number(t.dataset.idx)];
      if (c) {
        const f = t.dataset.field;
        c[f] = (f === 'name' || f === 'lecturer' || f === 'faculty') ? t.value : Math.max(0, num(t.value));
        saveState();
        updateProgramComputedCells(computeAll(state));
      }
      return;
    }

    if (['qa-duration', 'qa-peserta', 'qa-proposed-price', 'qa-direct-cost'].includes(t.id)) {
      if (t.id === 'qa-direct-cost') document.getElementById('qa-direct-preset').value = 'custom';
      updateQuickAddPreview();
      return;
    }

    if (t.id === 'course-search') {
      state.courseSearch = t.value;
      const calc = computeAll(state);
      const progCalc = calc.programs[state.activeProgram];
      if (!progCalc.isPackageMode) {
        document.getElementById('tbody-courses').innerHTML = buildProgramRowsHTML(progCalc.rows, getActiveBucket());
      }
      return;
    }

    if (t.dataset.action === 'course') {
      const bucket = getActiveBucket();
      const idx = Number(t.dataset.idx);
      const c = bucket.courses[idx];
      if (c) {
        const field = t.dataset.field;
        c[field] = (field === 'name' || field === 'lecturer' || field === 'faculty') ? t.value : num(t.value);
        saveState();
        updateProgramComputedCells(computeAll(state));
      }
      return;
    }

    const splitMap = {
      'split-paui-ui': ['paui', 'ui'], 'split-paui-creator': ['paui', 'creator'], 'split-paui-fs': ['paui', 'fs'],
      'split-fs-ui': ['fs', 'ui'], 'split-fs-creator': ['fs', 'creator'], 'split-fs-fs': ['fs', 'fs'],
      'ndp-split-paui-ui': ['paui', 'ui'], 'ndp-split-paui-creator': ['paui', 'creator'], 'ndp-split-paui-fs': ['paui', 'fs'],
      'ndp-split-fs-ui': ['fs', 'ui'], 'ndp-split-fs-creator': ['fs', 'creator'], 'ndp-split-fs-fs': ['fs', 'fs']
    };
    if (splitMap[t.id]) {
      const [k, f] = splitMap[t.id];
      getActiveBucket().splits[k][f] = num(t.value);
      saveState();
      updateProgramComputedCells(computeAll(state));
      return;
    }

    if (t.id.startsWith('uc-scen-')) {
      state.unitCost.scenarios[Number(t.id.replace('uc-scen-', ''))].peserta = Math.max(1, num(t.value));
      saveState();
      renderUnitCostFull(computeAll(state));
      return;
    }
    if (t.id.startsWith('uc-margin-')) {
      state.unitCost.margins[Number(t.id.replace('uc-margin-', ''))] = Math.max(0, num(t.value));
      saveState();
      renderUnitCostFull(computeAll(state));
      return;
    }
    if (t.id === 'uc-sim-slider') {
      state.unitCost.simPeserta = num(t.value);
      saveState();
      renderUnitCostSim(computeAll(state));
      return;
    }
    if (t.dataset.action === 'uc-prog') {
      const idx = Number(t.dataset.idx);
      const f = t.dataset.field;
      if (f === 'name') {
        state.unitCost.programs[idx].name = t.value;
        saveState();
        renderUnitCostSim(computeAll(state));
        return;
      }
      state.unitCost.programs[idx][f] = f === 'usefulYears' ? Math.max(1, num(t.value)) : Math.max(0, num(t.value));
      saveState();
      const calc = computeAll(state);
      renderUnitCostSim(calc);
      calc.unitCost.programs.forEach(p => {
        const setUc = (s, v) => {
          const el = document.querySelector(`[data-uc="${p.id}-${s}"]`);
          if (el) el.textContent = v;
        };
        setUc('content-label', `Produksi Konten (${rpShort(p.funding)} ÷ ${p.usefulYears} thn)`);
        setUc('content', rp(p.contentCost));
        setUc('lic', rp(p.licenseIspCost));
        setUc('bcd', rp(p.bcdCost));
        setUc('total', rp(p.totalDirectCost));
        setUc('nolic', rp(p.costWithoutLicenseIsp));
        const tot = p.totalDirectCost || 1;
        const pc = (p.contentCost / tot) * 100;
        const pl = (p.licenseIspCost / tot) * 100;
        const pb = (p.bcdCost / tot) * 100;
        const bC = document.querySelector(`[data-uc-bar="${p.id}-content"]`);
        const bL = document.querySelector(`[data-uc-bar="${p.id}-lic"]`);
        const bB = document.querySelector(`[data-uc-bar="${p.id}-bcd"]`);
        if (bC) bC.style.width = `${pc.toFixed(1)}%`;
        if (bL) bL.style.width = `${pl.toFixed(1)}%`;
        if (bB) bB.style.width = `${pb.toFixed(1)}%`;
        const leg = document.querySelector(`[data-uc-bar-legend="${p.id}"]`);
        if (leg) {
          leg.innerHTML = `
            <span><span class="legend-dot" style="display:inline-block;width:8px;height:8px;background:var(--chart-1);margin-right:4px;"></span>Konten ${pc.toFixed(0)}%</span>
            <span><span class="legend-dot" style="display:inline-block;width:8px;height:8px;background:var(--chart-2);margin-right:4px;"></span>Lisensi/ISP ${pl.toFixed(0)}%</span>
            <span><span class="legend-dot" style="display:inline-block;width:8px;height:8px;background:var(--chart-3);margin-right:4px;"></span>BCD ${pb.toFixed(0)}%</span>
          `;
        }
        const tbody = document.querySelector(`[data-uc-pricing="${p.id}"]`);
        if (tbody) tbody.innerHTML = pricingRowsHTML(p.pricingRows);
      });
      return;
    }

    if (t.id === 'op-salary' || t.id === 'op-hours-day' || t.id === 'op-days-month') {
      if (t.id === 'op-salary') state.operasional.salary = Math.max(0, num(t.value));
      if (t.id === 'op-hours-day') state.operasional.hoursPerDay = Math.max(1, num(t.value));
      if (t.id === 'op-days-month') state.operasional.daysPerMonth = Math.max(1, num(t.value));
      saveState();
      updateOperasionalReadouts(computeAll(state));
      return;
    }
    if (t.dataset.action === 'op-prog-title') {
      const key = t.dataset.key;
      const oldName = state.operasional.programs[key].name;
      state.operasional.programs[key].name = t.value;
      const linkedUc = state.unitCost.programs.find(p => p.id === `uc_${key}`);
      if (linkedUc && linkedUc.name === oldName) {
        linkedUc.name = t.value;
      }
      saveState();
      return;
    }
    if (t.dataset.action === 'op-item') {
      const key = t.dataset.key;
      const idx = Number(t.dataset.idx);
      const field = t.dataset.field;
      const item = state.operasional.programs[key].items[idx];
      if (!item) return;
      if (field === 'name') {
        item.name = t.value;
      } else if (field === 'hours') {
        const raw = String(t.value).trim();
        if (raw === '') {
          // Switching to flat-fee mode, preserve current cost
          const prevCalc = computeAll(state);
          const curItem = prevCalc.operasional.programs[key].items[idx];
          item.hours = null;
          item.manualCost = curItem ? Math.round(curItem.cost) : 0;
        } else {
          item.hours = Math.max(0, num(raw));
          item.manualCost = null; // Auto-calculate Jam x Tarif/jam
        }
      } else if (field === 'cost') {
        item.manualCost = Math.max(0, num(t.value));
      }
      saveState();
      updateOperasionalReadouts(computeAll(state));
      return;
    }

    if (t.dataset.action === 'license') {
      const idx = Number(t.dataset.idx);
      const f = t.dataset.field;
      state.biayaUser.licenses[idx][f] = f === 'name' ? t.value : Math.max(0, num(t.value));
      saveState();
      updateBiayaUserComputed(computeAll(state));
      return;
    }
    if (t.dataset.action === 'isp') {
      const idx = Number(t.dataset.idx);
      const f = t.dataset.field;
      state.biayaUser.isps[idx][f] = f === 'name' ? t.value : Math.max(0, num(t.value));
      saveState();
      updateBiayaUserComputed(computeAll(state));
      return;
    }
    if (t.id === 'bu-dppd-staff') {
      state.biayaUser.dppdStaff = Math.max(0, num(t.value));
      saveState();
      updateBiayaUserComputed(computeAll(state));
    }
  });

  // Import Excel modal bindings
  document.addEventListener('click', e => {
    if (e.target.closest('[data-open-import-excel]')) {
      openImportExcelModal();
      return;
    }
    if (e.target.closest('#btn-close-import-excel') || e.target.closest('#btn-cancel-import-excel') || e.target.id === 'import-excel-modal') {
      closeImportExcelModal();
      return;
    }
    if (e.target.closest('#btn-download-excel-template')) {
      const tp = document.getElementById('imp-target-program').value;
      downloadExcelTemplate(tp === 'AUTO' ? state.activeProgram : tp);
      return;
    }
    if (e.target.closest('#btn-confirm-import-excel')) {
      applyImportedExcelData();
      return;
    }
    if (e.target.closest('#imp-dropzone') && e.target.id !== 'input-import-excel') {
      document.getElementById('input-import-excel').click();
    }
  });

  document.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'input-import-excel' && t.files && t.files[0]) {
      handleImportExcelFile(t.files[0]);
      return;
    }
    if (t.id === 'imp-target-program') {
      syncImportModalLabels();
      refreshImportPreview();
      return;
    }
    if (t.id === 'imp-sheet-select') {
      importExcelCtx.sheetIdx = Number(t.value) || 0;
      const sh = importExcelCtx.sheets[importExcelCtx.sheetIdx];
      if (sh) document.getElementById('imp-ndp-pkg-name').value = sh.name || 'NDP Import';
      refreshImportPreview();
      return;
    }
    if (t.id === 'imp-ndp-pkg-alloc') {
      refreshImportPreview();
    }
  });

  document.addEventListener('input', e => {
    if (['imp-ndp-pkg-name', 'imp-ndp-pkg-peserta', 'imp-ndp-pkg-price'].includes(e.target.id)) {
      refreshImportPreview();
    }
  });

  const impDropzoneEl = document.getElementById('imp-dropzone');
  if (impDropzoneEl) {
    impDropzoneEl.addEventListener('dragover', e => {
      e.preventDefault();
      impDropzoneEl.classList.add('dragover');
    });
    impDropzoneEl.addEventListener('dragleave', () => impDropzoneEl.classList.remove('dragover'));
    impDropzoneEl.addEventListener('drop', e => {
      e.preventDefault();
      impDropzoneEl.classList.remove('dragover');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleImportExcelFile(e.dataTransfer.files[0]);
      }
    });
    impDropzoneEl.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        document.getElementById('input-import-excel').click();
      }
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.getElementById('audit-modal').classList.add('hidden');
      document.getElementById('summary-all-modal').classList.add('hidden');
      closeImportExcelModal();
      closeExportMenu();
    }
  });

  // Boot
  initTheme();
  renderAll();
})();
