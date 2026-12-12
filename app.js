/* ==========================================================================
   Kalkulator Keuangan Program (PREU, NDP, OOC, KPB) & Unit Cost OOC
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'kalkulator_program_ui_v3';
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
    { id: 'OOC', code: 'OOC', fullName: 'Open Online Course (OOC)', defaultScheme: 'nonkredit_sp', defaultDuration: 10 },
    { id: 'KPB', code: 'KPB', fullName: 'Kursus Pengembangan Berkelanjutan (KPB)', defaultScheme: 'nonkredit_il', defaultDuration: 12 }
  ];

  function createEmptyProgramBucket() {
    return {
      splits: {
        paui: { ui: 70, creator: 20, fs: 10 },
        fs: { ui: 50, creator: 20, fs: 30 }
      },
      pauiCourses: [],
      fsCourses: []
    };
  }

  // =========================================================================
  // DEFAULT STATE (PREU preloaded from HITUNG_PREU.xlsx + NDP, OOC, KPB)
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
          pauiCourses: [
            { id: 'p1', no: 1, scheme: 'kredit_il', group: 'Baru', name: 'Pre-University 2026 Ilmu Bumi', tarif: 500000, peserta: 45, duration: 2, proposedPrice: 250000, directCost: 2044167 },
            { id: 'p2', no: 2, scheme: 'kredit_il', group: 'Baru', name: 'Pre-University 2026 Pengantar Ilmu Kesehatan dan Kedokteran Gigi (PIKKG)', tarif: 500000, peserta: 5, duration: 2, proposedPrice: 300000, directCost: 2044167 },
            { id: 'p3', no: 3, scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Pengantar Bisnis', tarif: 500000, peserta: 130, duration: 2, proposedPrice: 200000, directCost: 2044167 },
            { id: 'p4', no: 4, scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Hukum Kesehatan', tarif: 500000, peserta: 94, duration: 2, proposedPrice: 200000, directCost: 2044167 },
            { id: 'p5', no: 5, scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Analisis Farmasi Dasar', tarif: 500000, peserta: 15, duration: 2, proposedPrice: 500000, directCost: 2044167 },
            { id: 'p6', no: 6, scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Sosiologi Organisasi dan Institusi', tarif: 500000, peserta: 71, duration: 3, proposedPrice: 300000, directCost: 2044167 },
            { id: 'p7', no: 8, scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Etika dan Pengembangan Pribadi', tarif: 500000, peserta: 40, duration: 3, proposedPrice: 300000, directCost: 2044167 },
            { id: 'p8', no: 9, scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Fisika Komputasi', tarif: 500000, peserta: 30, duration: 4, proposedPrice: 600000, directCost: 2044167 }
          ],
          fsCourses: [
            { id: 'f1', no: 10, scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Biologi Umum', tarif: 500000, peserta: 78, duration: 2, proposedPrice: 200000, directCost: 377500 },
            { id: 'f2', no: 11, scheme: 'kredit_il', group: 'Rerun', name: 'Pre-University 2026 Fisiologi Tumbuhan', tarif: 500000, peserta: 2, duration: 3, proposedPrice: 250000, directCost: 377500 }
          ]
        },
        NDP: createEmptyProgramBucket(),
        OOC: createEmptyProgramBucket(),
        KPB: createEmptyProgramBucket()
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
          en: { name: 'MOOCs Bahasa Inggris', hoursB: 6, hoursC: 4, hoursD: 3, espay: null },
          id2025: { name: 'MOOCs Bahasa Indonesia 2025', hoursB: 5, hoursC: 3, hoursD: 2, espay: 20167 },
          id2026: { name: 'MOOCs Bahasa Indonesia 2026 (PREU)', hoursB: 5, hoursC: 3, hoursD: 2, espay: 2500 }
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

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.programs || !parsed.programs.PREU || !parsed.biayaUser) return getDefaultState();
      const def = getDefaultState();
      PROGRAMS_META.forEach(pm => {
        if (!parsed.programs[pm.id]) parsed.programs[pm.id] = createEmptyProgramBucket();
      });
      return { ...def, ...parsed };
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
    const netto = honor < 0 ? (omzet - directCost - ppn) : (omzet - directCost - ppn - honor);

    const rUI = num(split.ui) / 100;
    const rCr = num(split.creator) / 100;
    const rFS = num(split.fs) / 100;
    const ui = netto * rUI;
    const creator = netto * rCr;
    const fs = netto * rFS;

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
      netto,
      ui,
      creator,
      fs,
      bepPeserta,
      isDeficit
    };
  }

  function computeProgramBucket(bucket, formulaMode, roundingRule) {
    function calcList(courses, split) {
      const rows = courses.map(c => computeSingleCourse(c, split, roundingRule));
      const totals = rows.reduce(
        (acc, r) => ({
          peserta: acc.peserta + num(r.peserta),
          directCost: acc.directCost + num(r.directCost),
          omzet: acc.omzet + r.omzet,
          honor: acc.honor + r.honor,
          netto: acc.netto + r.netto,
          ui: acc.ui + r.ui,
          creator: acc.creator + r.creator,
          fs: acc.fs + r.fs
        }),
        { peserta: 0, directCost: 0, omzet: 0, honor: 0, netto: 0, ui: 0, creator: 0, fs: 0 }
      );
      return { rows, totals };
    }

    const paui = calcList(bucket.pauiCourses, bucket.splits.paui);
    const fs = calcList(bucket.fsCourses, bucket.splits.fs);
    const allCourses = [...paui.rows, ...fs.rows];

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

    const rekapUI = paui.totals.ui + fs.totals.ui;
    const rekapCreator = paui.totals.creator + fs.totals.creator;
    const rekapFS = paui.totals.fs + fs.totals.fs;
    const rekapTotal = rekapHonor + rekapUI + rekapCreator + rekapFS;
    const rekapPayable = rekapTotal - rekapUI;
    const rekapCreatorPlusFS = rekapCreator + rekapFS;
    const deficitCount = allCourses.filter(r => r.isDeficit).length;

    return {
      paui,
      fs,
      totalOmzet: paui.totals.omzet + fs.totals.omzet,
      totalDirectCost: paui.totals.directCost + fs.totals.directCost,
      totalNetto: paui.totals.netto + fs.totals.netto,
      totalPeserta: paui.totals.peserta + fs.totals.peserta,
      totalCourses: allCourses.length,
      rekap: {
        honor: rekapHonor,
        positiveHonorAll,
        ui: rekapUI,
        creator: rekapCreator,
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
      const costB = num(prog.hoursB) * hourlyRate;
      const costC = num(prog.hoursC) * hourlyRate;
      const costD = num(prog.hoursD) * hourlyRate;
      const costEspay = prog.espay !== null && prog.espay !== undefined ? num(prog.espay) : 0;
      opTotals[key] = { ...prog, costB, costC, costD, costEspay, total: costB + costC + costD + costEspay };
    }

    // --- SHEET 2: UNIT COST OOC ---
    const margins = st.unitCost.margins.map(m => num(m) / 100);
    const unitPrograms = st.unitCost.programs.map(p => {
      const years = Math.max(1, num(p.usefulYears));
      const contentCost = num(p.funding) / years;
      const licenseIspCost = totalCostPerSso;
      const bcdCost = opTotals[p.opKey] ? opTotals[p.opKey].total : 0;
      const totalDirectCost = contentCost + licenseIspCost + bcdCost;
      const costWithoutLicenseIsp = contentCost + bcdCost;
      return { ...p, contentCost, licenseIspCost, bcdCost, totalDirectCost, costWithoutLicenseIsp };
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

    const directCostPresets = [
      { id: 'custom', label: 'Manual / Custom (isi nominal sendiri)', value: null },
      { id: 'preu_paui', label: 'PREU PAUI (Produksi 5jt/3th + BCD 2026)', value: Math.round(unitPrograms[2].costWithoutLicenseIsp) },
      { id: 'bcd_2026', label: 'Direct Labor BCD 2026 / Pendanaan F/S', value: Math.round(opTotals.id2026.total) },
      { id: 'bcd_2025', label: 'Direct Labor BCD 2025 (ID)', value: Math.round(opTotals.id2025.total) },
      { id: 'bcd_en', label: 'Direct Labor BCD Bahasa Inggris', value: Math.round(opTotals.en.total) },
      { id: 'uc_preu2026', label: 'Unit Cost Full PREU 2026 (+Lisensi/ISP)', value: Math.round(unitPrograms[2].totalDirectCost) },
      { id: 'uc_id2025', label: 'Unit Cost Full MOOCs ID 2025', value: Math.round(unitPrograms[1].totalDirectCost) },
      { id: 'uc_en', label: 'Unit Cost Full MOOCs Inggris', value: Math.round(unitPrograms[0].totalDirectCost) }
    ];

    // --- 4 PROGRAMS (PREU, NDP, OOC, KPB) ---
    const computedPrograms = {};
    PROGRAMS_META.forEach(pm => {
      computedPrograms[pm.id] = computeProgramBucket(st.programs[pm.id], st.formulaMode, st.roundingRule);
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
    if (q && !row.name.toLowerCase().includes(q)) return false;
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

  function buildProgramRowsHTML(listType, rows) {
    if (!rows.length) {
      return `<tr><td colspan="19" class="center text-muted" style="padding:22px;">Belum ada course pada tabel ${listType === 'paui' ? 'PAUI' : 'F/S'} untuk program <strong>${state.activeProgram}</strong>. Klik <strong>+ Baris ${listType === 'paui' ? 'PAUI' : 'F/S'}</strong> atau <strong>+ Hitung &amp; Tambah Course Baru</strong> di atas.</td></tr>`;
    }

    const filtered = rows
      .map((r, originalIdx) => ({ r, originalIdx }))
      .filter(item => matchesCourseFilter(item.r));

    if (!filtered.length) {
      return `<tr><td colspan="19" class="center text-muted" style="padding:18px;">Tidak ada course yang cocok dengan filter pencarian.</td></tr>`;
    }

    let html = '';
    let lastGroup = null;

    filtered.forEach(({ r, originalIdx }) => {
      if (r.group !== lastGroup) {
        lastGroup = r.group;
        const gTitle = r.group === 'Baru' ? `Program ${state.activeProgram} — Course Baru` : `Program ${state.activeProgram} — Course Rerun`;
        html += `<tr class="group-row"><td colspan="19">${gTitle}</td></tr>`;
      }

      const schemeOpts = Object.values(COURSE_SCHEMES).map(sc =>
        `<option value="${sc.code}" ${r.scheme === sc.code ? 'selected' : ''}>${sc.label}</option>`
      ).join('');

      const priceSub = r.hargaCourse !== r.rawCoursePrice
        ? `<span class="sub-val" title="Harga diajukan + PPN 11%">(${rp(r.rawCoursePrice)})</span>`
        : '';

      html += `
        <tr data-row-id="${r.id}">
          <td class="center text-muted mono">${r.no}</td>
          <td class="left">
            <input type="text" class="cell-input text w-name" value="${esc(r.name)}" title="${esc(r.name)}"
              data-action="course" data-list="${listType}" data-idx="${originalIdx}" data-field="name" />
          </td>
          <td class="left">
            <select class="cell-input text w-scheme" style="cursor:pointer;"
              data-action="course-scheme" data-list="${listType}" data-idx="${originalIdx}">
              ${schemeOpts}
            </select>
          </td>
          <td class="left">
            <select class="cell-input text w-tipe" style="cursor:pointer;"
              data-action="course-select" data-list="${listType}" data-idx="${originalIdx}" data-field="group">
              <option value="Baru" ${r.group === 'Baru' ? 'selected' : ''}>Baru</option>
              <option value="Rerun" ${r.group === 'Rerun' ? 'selected' : ''}>Rerun</option>
            </select>
          </td>
          <td>
            <input type="number" step="1000" min="0" class="cell-input w-money" value="${r.tarif}"
              data-action="course" data-list="${listType}" data-idx="${originalIdx}" data-field="tarif"
              data-tarif-input="${r.id}" />
          </td>
          <td>
            <input type="number" step="1" min="0" class="cell-input w-sm" value="${r.peserta}"
              data-action="course" data-list="${listType}" data-idx="${originalIdx}" data-field="peserta" />
          </td>
          <td>
            <div style="display:flex;align-items:center;gap:4px;">
              <input type="number" step="1" min="0" class="cell-input w-sm" value="${r.duration}"
                data-action="course" data-list="${listType}" data-idx="${originalIdx}" data-field="duration" />
              <span class="text-muted" style="font-size:11px;min-width:24px;text-align:left;" data-cell="${r.id}-unit">${r.schemeMeta.unit}</span>
            </div>
          </td>
          <td>
            <input type="number" step="10000" min="0" class="cell-input w-money" value="${r.proposedPrice}"
              data-action="course" data-list="${listType}" data-idx="${originalIdx}" data-field="proposedPrice" />
          </td>
          <td class="mono text-muted" data-cell="${r.id}-ppn">${rp(r.ppn)}</td>
          <td class="mono" style="font-weight:600;" data-cell="${r.id}-hargaCourse">${rp(r.hargaCourse)}${priceSub}</td>
          <td>
            <input type="number" step="10000" min="0" class="cell-input w-money-lg" value="${Math.round(r.directCost)}"
              data-action="course" data-list="${listType}" data-idx="${originalIdx}" data-field="directCost" />
          </td>
          <td class="mono" data-cell="${r.id}-omzet">${rp(r.omzet)}</td>
          <td class="mono ${r.honor < 0 ? 'text-danger' : ''}" data-cell="${r.id}-honor">${rp(r.honor)}</td>
          <td class="mono ${r.netto < 0 ? 'text-danger' : ''}" style="font-weight:600;" data-cell="${r.id}-netto">${rp(r.netto)}</td>
          <td class="center" data-cell="${r.id}-bep">${renderBepBadge(r)}</td>
          <td class="mono" data-cell="${r.id}-ui">${rp(r.ui)}</td>
          <td class="mono" data-cell="${r.id}-creator">${rp(r.creator)}</td>
          <td class="mono" data-cell="${r.id}-fs">${rp(r.fs)}</td>
          <td class="center no-print">
            <button type="button" class="row-del-btn" title="Hapus course" data-delete-course="${listType}:${originalIdx}">✕</button>
          </td>
        </tr>
      `;
    });
    return html;
  }

  function renderProgramFoot(listType, totals) {
    document.getElementById(`tfoot-${listType}`).innerHTML = `
      <tr>
        <td colspan="5" class="left">Total (${state.activeProgram} — ${listType === 'paui' ? 'PAUI' : 'F/S'})</td>
        <td class="mono">${fmtInt.format(totals.peserta)}</td>
        <td colspan="4"></td>
        <td class="mono">${rp(totals.directCost)}</td>
        <td class="mono">${rp(totals.omzet)}</td>
        <td class="mono ${totals.honor < 0 ? 'text-danger' : ''}">${rp(totals.honor)}</td>
        <td class="mono ${totals.netto < 0 ? 'text-danger' : ''}">${rp(totals.netto)}</td>
        <td></td>
        <td class="mono">${rp(totals.ui)}</td>
        <td class="mono">${rp(totals.creator)}</td>
        <td class="mono">${rp(totals.fs)}</td>
        <td class="no-print"></td>
      </tr>
    `;
  }

  function updateProgramComputedCells(calc) {
    const progCalc = calc.programs[state.activeProgram];
    const bucket = getActiveBucket();

    renderProgramSwitcher(calc);

    document.getElementById('kpi-omzet').textContent = rp(progCalc.totalOmzet);
    document.getElementById('kpi-omzet-sub').textContent = `${fmtInt.format(progCalc.totalPeserta)} peserta · ${progCalc.totalCourses} course`;
    document.getElementById('kpi-direct-cost').textContent = rp(progCalc.totalDirectCost);
    document.getElementById('kpi-netto-sub').textContent = `Total Netto: ${rp(progCalc.totalNetto)}`;
    document.getElementById('kpi-ui').textContent = rp(progCalc.rekap.ui);
    document.getElementById('kpi-payable').textContent = rp(progCalc.rekap.payable);
    document.getElementById('kpi-payable-sub').textContent = `Honor ${rpShort(progCalc.rekap.honor)} · Pencipta+F/S ${rpShort(progCalc.rekap.creatorPlusFS)}`;

    ['paui', 'fs'].forEach(k => {
      const sp = bucket.splits[k];
      const sum = num(sp.ui) + num(sp.creator) + num(sp.fs);
      const sumEl = document.getElementById(`split-${k}-sum`);
      sumEl.textContent = `= ${sum}%`;
      sumEl.style.color = Math.abs(sum - 100) < 0.001 ? 'var(--success)' : 'var(--danger)';
      document.getElementById(`th-${k}-ui`).textContent = `UI (${sp.ui}%)`;
      document.getElementById(`th-${k}-creator`).textContent = `Pencipta (${sp.creator}%)`;
      document.getElementById(`th-${k}-fs`).textContent = `F/S (${sp.fs}%)`;
    });

    [...progCalc.paui.rows, ...progCalc.fs.rows].forEach(r => {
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
      set('netto', rp(r.netto), r.netto < 0);
      set('ui', rp(r.ui));
      set('creator', rp(r.creator));
      set('fs', rp(r.fs));
      const bepEl = document.querySelector(`[data-cell="${r.id}-bep"]`);
      if (bepEl) bepEl.innerHTML = renderBepBadge(r);
    });

    renderProgramFoot('paui', progCalc.paui.totals);
    renderProgramFoot('fs', progCalc.fs.totals);

    const rk = progCalc.rekap;
    document.getElementById('rekap-honor').textContent = rp(rk.honor);
    document.getElementById('rekap-ui').textContent = rp(rk.ui);
    document.getElementById('rekap-creator').textContent = rp(rk.creator);
    document.getElementById('rekap-fs').textContent = rp(rk.fs);
    document.getElementById('rekap-total').textContent = rp(rk.total);
    document.getElementById('rekap-payable').textContent = rp(rk.payable);
    document.getElementById('rekap-creator-fs').textContent = rp(rk.creatorPlusFS);
    const defEl = document.getElementById('rekap-deficit-count');
    defEl.textContent = `${rk.deficitCount} course`;
    defEl.className = rk.deficitCount > 0 ? 'badge badge-danger' : 'badge badge-ok';

    document.getElementById('rekap-mode-note').textContent = state.formulaMode === 'excel'
      ? 'Mode Excel Asli: Honor Dosen memakai rumus K16 + SUMIF(K10:K26, ">0") sesuai HITUNG_PREU.xlsx.'
      : 'Mode Terkoreksi: Honor Dosen menjumlahkan seluruh honor positif dari Tabel PAUI & F/S tanpa penghitungan ganda.';

    renderDistributionChart(progCalc);
    renderCoursesChart(progCalc);
    updateQuickAddPreview();
  }

  function renderProgramFull(calc) {
    const bucket = getActiveBucket();
    const progCalc = calc.programs[state.activeProgram];

    populateDirectCostPresets(calc);
    document.getElementById('rounding-rule').value = state.roundingRule;
    document.getElementById('course-search').value = state.courseSearch || '';
    document.querySelectorAll('.filter-pill').forEach(b => {
      b.classList.toggle('active', b.dataset.filter === state.courseFilter);
    });

    document.getElementById('split-paui-ui').value = bucket.splits.paui.ui;
    document.getElementById('split-paui-creator').value = bucket.splits.paui.creator;
    document.getElementById('split-paui-fs').value = bucket.splits.paui.fs;
    document.getElementById('split-fs-ui').value = bucket.splits.fs.ui;
    document.getElementById('split-fs-creator').value = bucket.splits.fs.creator;
    document.getElementById('split-fs-fs').value = bucket.splits.fs.fs;

    document.getElementById('tbody-paui').innerHTML = buildProgramRowsHTML('paui', progCalc.paui.rows);
    document.getElementById('tbody-fs').innerHTML = buildProgramRowsHTML('fs', progCalc.fs.rows);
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
            <td class="left">TOTAL 4 PROGRAM</td>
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
    document.getElementById('uc-programs-container').innerHTML = calc.unitCost.programs.map((p, idx) => {
      const tot = p.totalDirectCost || 1;
      const pc = (p.contentCost / tot) * 100;
      const pl = (p.licenseIspCost / tot) * 100;
      const pb = (p.bcdCost / tot) * 100;
      const warn = state.formulaMode === 'excel' && p.id === 'preu2026'
        ? `<div class="alert-banner">Mode Excel Asli: Tabel harga jual di bawah memakai Total Cost Bagian B (${rp(p.baseCostForPricing)}) sesuai sel $C$36 di Excel.</div>`
        : (state.formulaMode === 'excel' && p.id === 'en'
          ? `<div class="alert-banner">Mode Excel Asli: Kolom +${m[2]}% mengalikan harga +${m[0]}% dengan (1 + ${m[2]}%) sesuai sel F24:F26 di Excel.</div>`
          : '');

      return `
        <div class="card card-pad" style="display:flex;flex-direction:column;gap:14px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-bottom:12px;border-bottom:1px solid var(--border-subtle);">
            <div>
              <h3 class="card-title">${p.code}. ${esc(p.name)}</h3>
              <p class="card-desc">Direct Cost per Unit &amp; Estimasi Harga Jual OOC</p>
            </div>
            <div class="toolbar-group">
              <div class="split-box">
                <label>Pendanaan Rp <input type="number" step="500000" min="0" value="${p.funding}" data-action="uc-prog" data-idx="${idx}" data-field="funding" class="inline-num wide" /></label>
                <label>Masa Manfaat <input type="number" step="1" min="1" max="20" value="${p.usefulYears}" data-action="uc-prog" data-idx="${idx}" data-field="usefulYears" class="inline-num" /> thn</label>
              </div>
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
                    <td class="left text-muted">Aktivitas B, C, D (dari Tab 3)</td>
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

    document.getElementById('op-programs-grid').innerHTML = ['en', 'id2025', 'id2026'].map(key => {
      const p = calc.operasional.programs[key];
      const hasEspay = p.espay !== null && p.espay !== undefined;
      return `
        <div class="card" style="overflow:hidden;">
          <div class="card-header" style="background:var(--bg-subtle);">
            <h3 class="card-title">${esc(p.name)}</h3>
          </div>
          <div style="padding:10px 14px 14px;">
            <table class="fin-table">
              <thead>
                <tr>
                  <th class="left" style="background:transparent;">Aktivitas</th>
                  <th style="background:transparent;width:68px;">Jam</th>
                  <th style="background:transparent;width:112px;">Biaya</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td class="left"><strong>B.</strong> Maintenance &amp; update minor</td>
                  <td><input type="number" step="0.5" min="0" value="${p.hoursB}" data-action="op-prog" data-key="${key}" data-field="hoursB" class="cell-input" /></td>
                  <td class="mono" data-op-cell="${key}-B">${rp(p.costB)}</td>
                </tr>
                <tr>
                  <td class="left"><strong>C.</strong> Quality Control</td>
                  <td><input type="number" step="0.5" min="0" value="${p.hoursC}" data-action="op-prog" data-key="${key}" data-field="hoursC" class="cell-input" /></td>
                  <td class="mono" data-op-cell="${key}-C">${rp(p.costC)}</td>
                </tr>
                <tr>
                  <td class="left"><strong>D.</strong> Admin LMS</td>
                  <td><input type="number" step="0.5" min="0" value="${p.hoursD}" data-action="op-prog" data-key="${key}" data-field="hoursD" class="cell-input" /></td>
                  <td class="mono" data-op-cell="${key}-D">${rp(p.costD)}</td>
                </tr>
                ${hasEspay ? `
                <tr>
                  <td class="left">Admin Espay (biaya tetap)</td>
                  <td class="center text-muted">—</td>
                  <td><input type="number" step="500" min="0" value="${p.espay}" data-action="op-prog" data-key="${key}" data-field="espay" class="cell-input" /></td>
                </tr>` : ''}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="2" class="left">Total Direct Cost (Labor)</td>
                  <td class="mono text-brand" data-op-cell="${key}-total">${rp(p.total)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      `;
    }).join('');
  }

  function updateOperasionalReadouts(calc) {
    document.getElementById('op-hourly-rate').textContent = rp(calc.operasional.hourlyRate);
    document.getElementById('op-monthly-hours').textContent = `${fmtInt.format(calc.operasional.monthlyHours)} jam kerja/bulan`;
    for (const [key, p] of Object.entries(calc.operasional.programs)) {
      ['B', 'C', 'D', 'total'].forEach(s => {
        const el = document.querySelector(`[data-op-cell="${key}-${s}"]`);
        if (!el) return;
        el.textContent = s === 'total' ? rp(p.total) : rp(p[`cost${s}`]);
      });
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
    const headers = (sp) => [
      'No', 'Status', 'Skema Tarif', 'Nama Course', 'Tarif Honor', 'Satuan', 'Peserta', 'Lama',
      'Harga Diajukan', 'PPN 11%', 'Harga Course (Bulat)', 'Direct Cost (Rp)',
      'Omzet', 'Honor Dosen', 'Netto', 'BEP Peserta', `UI (${sp.ui}%)`, `Pencipta (${sp.creator}%)`, `F/S (${sp.fs}%)`
    ].map(h => xlsCell(h, 'Header'));

    const mapRows = (rows) => rows.map(r => xlsRow([
      xlsCell(r.no), xlsCell(r.group), xlsCell(r.schemeMeta.label), xlsCell(r.name),
      xlsCell(r.tarif, 'Money'), xlsCell(r.schemeMeta.unit), xlsCell(r.peserta), xlsCell(r.duration),
      xlsCell(r.proposedPrice, 'Money'), xlsCell(r.ppn, 'Money'), xlsCell(r.hargaCourse, 'Money'),
      xlsCell(Math.round(r.directCost), 'Money'), xlsCell(Math.round(r.omzet), 'Money'),
      xlsCell(Math.round(r.honor), 'Money'), xlsCell(Math.round(r.netto), 'Money'),
      xlsCell(r.bepPeserta), xlsCell(Math.round(r.ui), 'Money'), xlsCell(Math.round(r.creator), 'Money'), xlsCell(Math.round(r.fs), 'Money')
    ]));

    const rows = [
      xlsRow([xlsCell(`${pm.fullName} — 1. Pendanaan PAUI`, 'Title')]),
      xlsRow(headers(bucket.splits.paui)),
      ...mapRows(progCalc.paui.rows),
      xlsRow([xlsCell('Total PAUI', 'Bold'), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(progCalc.paui.totals.peserta, 'Bold'), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(Math.round(progCalc.paui.totals.directCost), 'MoneyBold'), xlsCell(Math.round(progCalc.paui.totals.omzet), 'MoneyBold'), xlsCell(Math.round(progCalc.paui.totals.honor), 'MoneyBold'), xlsCell(Math.round(progCalc.paui.totals.netto), 'MoneyBold'), xlsCell(''), xlsCell(Math.round(progCalc.paui.totals.ui), 'MoneyBold'), xlsCell(Math.round(progCalc.paui.totals.creator), 'MoneyBold'), xlsCell(Math.round(progCalc.paui.totals.fs), 'MoneyBold')]),
      xlsRow([]),
      xlsRow([xlsCell(`${pm.fullName} — 2. Pendanaan F/S`, 'Title')]),
      xlsRow(headers(bucket.splits.fs)),
      ...mapRows(progCalc.fs.rows),
      xlsRow([xlsCell('Total F/S', 'Bold'), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(progCalc.fs.totals.peserta, 'Bold'), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(''), xlsCell(Math.round(progCalc.fs.totals.directCost), 'MoneyBold'), xlsCell(Math.round(progCalc.fs.totals.omzet), 'MoneyBold'), xlsCell(Math.round(progCalc.fs.totals.honor), 'MoneyBold'), xlsCell(Math.round(progCalc.fs.totals.netto), 'MoneyBold'), xlsCell(''), xlsCell(Math.round(progCalc.fs.totals.ui), 'MoneyBold'), xlsCell(Math.round(progCalc.fs.totals.creator), 'MoneyBold'), xlsCell(Math.round(progCalc.fs.totals.fs), 'MoneyBold')]),
      xlsRow([]),
      xlsRow([xlsCell(`Rekapitulasi ${pm.code}`, 'Title')]),
      xlsRow([xlsCell('Honor Dosen'), xlsCell(Math.round(progCalc.rekap.honor), 'Money')]),
      xlsRow([xlsCell('Bagi Hasil UI'), xlsCell(Math.round(progCalc.rekap.ui), 'Money')]),
      xlsRow([xlsCell('Bagi Hasil Pencipta'), xlsCell(Math.round(progCalc.rekap.creator), 'Money')]),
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
      xlsRow([xlsCell('REKAPITULASI GABUNGAN 4 PROGRAM (PREU, NDP, OOC, KPB)', 'Title')]),
      xlsRow(['Program', 'Jumlah Course', 'Total Peserta', 'Direct Cost', 'Omzet', 'Honor Dosen', 'Netto', 'Bagi Hasil UI', 'Perlu Dibayarkan'].map(h => xlsCell(h, 'Header'))),
      ...PROGRAMS_META.map(pm => {
        const cp = calc.programs[pm.id];
        return xlsRow([xlsCell(pm.fullName), xlsCell(cp.totalCourses), xlsCell(cp.totalPeserta), xlsCell(Math.round(cp.totalDirectCost), 'Money'), xlsCell(Math.round(cp.totalOmzet), 'Money'), xlsCell(Math.round(cp.rekap.honor), 'Money'), xlsCell(Math.round(cp.totalNetto), 'Money'), xlsCell(Math.round(cp.rekap.ui), 'Money'), xlsCell(Math.round(cp.rekap.payable), 'Money')]);
      }),
      xlsRow([xlsCell('TOTAL GABUNGAN', 'Bold'), xlsCell(calc.grandTotals.courses, 'Bold'), xlsCell(calc.grandTotals.peserta, 'Bold'), xlsCell(Math.round(calc.grandTotals.directCost), 'MoneyBold'), xlsCell(Math.round(calc.grandTotals.omzet), 'MoneyBold'), xlsCell(Math.round(calc.grandTotals.honor), 'MoneyBold'), xlsCell(Math.round(calc.grandTotals.netto), 'MoneyBold'), xlsCell(Math.round(calc.grandTotals.ui), 'MoneyBold'), xlsCell(Math.round(calc.grandTotals.payable), 'MoneyBold')])
    ];

    const m = state.unitCost.margins;
    const s2Rows = [xlsRow([xlsCell('PERHITUNGAN TOTAL COST & ESTIMASI HARGA JUAL OOC', 'Title')])];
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
    ['en', 'id2025', 'id2026'].forEach(k => {
      const p = calc.operasional.programs[k];
      s3Rows.push(xlsRow([]));
      s3Rows.push(xlsRow([xlsCell(p.name, 'Bold')]));
      s3Rows.push(xlsRow(['Aktivitas', 'Jam', 'Biaya'].map(h => xlsCell(h, 'Header'))));
      s3Rows.push(xlsRow([xlsCell('B. Maintenance & update minor'), xlsCell(p.hoursB), xlsCell(Math.round(p.costB), 'Money')]));
      s3Rows.push(xlsRow([xlsCell('C. Quality Control'), xlsCell(p.hoursC), xlsCell(Math.round(p.costC), 'Money')]));
      s3Rows.push(xlsRow([xlsCell('D. Admin LMS'), xlsCell(p.hoursD), xlsCell(Math.round(p.costD), 'Money')]));
      if (p.espay !== null && p.espay !== undefined) {
        s3Rows.push(xlsRow([xlsCell('Admin Espay'), xlsCell('-'), xlsCell(Math.round(p.costEspay), 'Money')]));
      }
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
 <Worksheet ss:Name="Rekap 4 Program"><Table>${rekapRows.join('')}</Table></Worksheet>
 ${progSheets}
 <Worksheet ss:Name="Unit Cost"><Table>${s2Rows.join('')}</Table></Worksheet>
 <Worksheet ss:Name="Kegiatan Operasional"><Table>${s3Rows.join('')}</Table></Worksheet>
 <Worksheet ss:Name="biaya user"><Table>${s4Rows.join('')}</Table></Worksheet>
</Workbook>`;

    downloadFile('HITUNG_PROGRAM_PREU_NDP_OOC_KPB.xls', xml, 'application/vnd.ms-excel;charset=utf-8;');
    showToast('File Excel (8 sheet) berhasil diunduh');
  }

  function exportCSV() {
    const calc = computeAll(state);
    const progCalc = calc.programs[state.activeProgram];
    const header = ['Program', 'Pendanaan', 'No', 'Status', 'Skema Tarif', 'Nama Course', 'Tarif Honor', 'Satuan', 'Peserta', 'Lama', 'Harga Diajukan', 'PPN 11%', 'Harga Course', 'Direct Cost', 'Omzet', 'Honor Dosen', 'Netto', 'BEP', 'UI', 'Pencipta', 'F/S'];
    const lines = [header.join(',')];
    const pushRows = (src, rows) => rows.forEach(r => {
      lines.push([
        state.activeProgram, src, r.no, r.group, `"${r.schemeMeta.label}"`, `"${String(r.name).replace(/"/g, '""')}"`,
        r.tarif, r.schemeMeta.unit, r.peserta, r.duration, r.proposedPrice, r.ppn, r.hargaCourse,
        Math.round(r.directCost), Math.round(r.omzet), Math.round(r.honor), Math.round(r.netto),
        r.bepPeserta, Math.round(r.ui), Math.round(r.creator), Math.round(r.fs)
      ].join(','));
    });
    pushRows('PAUI', progCalc.paui.rows);
    pushRows('F/S', progCalc.fs.rows);
    downloadFile(`hasil_${state.activeProgram.toLowerCase()}.csv`, '\uFEFF' + lines.join('\n'), 'text/csv;charset=utf-8;');
    showToast(`File CSV program ${state.activeProgram} berhasil diunduh`);
  }

  function exportJSON() {
    const payload = { version: 3, exportedAt: new Date().toISOString(), state, computed: computeAll(state) };
    downloadFile('backup_kalkulator_program.json', JSON.stringify(payload, null, 2), 'application/json');
    showToast('Backup JSON berhasil disimpan');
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
    const nums = [...bucket.pauiCourses, ...bucket.fsCourses].map(c => num(c.no));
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
      const funding = document.getElementById('qa-funding').value;
      const schemeKey = document.getElementById('qa-scheme').value;
      const scheme = COURSE_SCHEMES[schemeKey] || COURSE_SCHEMES.kredit_il;
      const nameRaw = document.getElementById('qa-name').value.trim();
      const newCourse = {
        id: state.activeProgram.toLowerCase() + '_' + Date.now(),
        no: nextCourseNumber(bucket),
        scheme: schemeKey,
        group: document.getElementById('qa-status').value,
        name: nameRaw || `${state.activeProgram} Course Baru`,
        tarif: scheme.defaultTarif,
        peserta: Math.max(0, num(document.getElementById('qa-peserta').value)),
        duration: Math.max(0, num(document.getElementById('qa-duration').value)),
        proposedPrice: Math.max(0, num(document.getElementById('qa-proposed-price').value)),
        directCost: Math.max(0, num(document.getElementById('qa-direct-cost').value))
      };
      (funding === 'paui' ? bucket.pauiCourses : bucket.fsCourses).push(newCourse);
      state.courseFilter = 'all';
      state.courseSearch = '';
      saveState();
      document.getElementById('qa-name').value = '';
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

    if (e.target.closest('#btn-add-paui') || e.target.closest('#btn-add-fs')) {
      const isPaui = Boolean(e.target.closest('#btn-add-paui'));
      const bucket = getActiveBucket();
      const meta = getActiveMeta();
      const scheme = COURSE_SCHEMES[meta.defaultScheme];
      const calc = computeAll(state);
      const defaultDc = isPaui
        ? calc.unitCost.directCostPresets[1].value
        : calc.unitCost.directCostPresets[2].value;

      const arr = isPaui ? bucket.pauiCourses : bucket.fsCourses;
      arr.push({
        id: state.activeProgram.toLowerCase() + '_' + Date.now(),
        no: nextCourseNumber(bucket),
        scheme: scheme.code,
        group: 'Baru',
        name: `${state.activeProgram} Course Baru`,
        tarif: scheme.defaultTarif,
        peserta: 30,
        duration: meta.defaultDuration,
        proposedPrice: 250000,
        directCost: defaultDc
      });
      state.courseFilter = 'all';
      state.courseSearch = '';
      saveState();
      renderProgramFull(computeAll(state));
      showToast(`Baris baru ditambahkan ke ${state.activeProgram} (${isPaui ? 'PAUI' : 'F/S'})`);
      return;
    }

    const delCourse = e.target.closest('[data-delete-course]');
    if (delCourse) {
      const [listType, idxStr] = delCourse.dataset.deleteCourse.split(':');
      const bucket = getActiveBucket();
      (listType === 'paui' ? bucket.pauiCourses : bucket.fsCourses).splice(Number(idxStr), 1);
      saveState();
      renderProgramFull(computeAll(state));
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
    }
  });

  document.addEventListener('change', e => {
    const t = e.target;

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

    if (t.dataset.action === 'course-scheme') {
      const bucket = getActiveBucket();
      const arr = t.dataset.list === 'paui' ? bucket.pauiCourses : bucket.fsCourses;
      const idx = Number(t.dataset.idx);
      const sc = COURSE_SCHEMES[t.value] || COURSE_SCHEMES.kredit_il;
      arr[idx].scheme = sc.code;
      arr[idx].tarif = sc.defaultTarif;
      saveState();
      const tarifInput = document.querySelector(`[data-tarif-input="${arr[idx].id}"]`);
      if (tarifInput) tarifInput.value = sc.defaultTarif;
      updateProgramComputedCells(computeAll(state));
      showToast(`Tarif otomatis diatur ke ${rp(sc.defaultTarif)} / ${sc.unit}`);
      return;
    }

    if (t.dataset.action === 'course-select') {
      const bucket = getActiveBucket();
      const arr = t.dataset.list === 'paui' ? bucket.pauiCourses : bucket.fsCourses;
      arr[Number(t.dataset.idx)][t.dataset.field] = t.value;
      saveState();
      renderProgramFull(computeAll(state));
      return;
    }

    if (t.id === 'input-import-json' && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const nextState = parsed.state || parsed;
          if (!nextState.programs || !nextState.biayaUser) throw new Error('Format JSON tidak valid');
          state = { ...getDefaultState(), ...nextState };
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

    if (['qa-duration', 'qa-peserta', 'qa-proposed-price', 'qa-direct-cost'].includes(t.id)) {
      if (t.id === 'qa-direct-cost') document.getElementById('qa-direct-preset').value = 'custom';
      updateQuickAddPreview();
      return;
    }

    if (t.id === 'course-search') {
      state.courseSearch = t.value;
      const calc = computeAll(state);
      const progCalc = calc.programs[state.activeProgram];
      document.getElementById('tbody-paui').innerHTML = buildProgramRowsHTML('paui', progCalc.paui.rows);
      document.getElementById('tbody-fs').innerHTML = buildProgramRowsHTML('fs', progCalc.fs.rows);
      return;
    }

    if (t.dataset.action === 'course') {
      const bucket = getActiveBucket();
      const arr = t.dataset.list === 'paui' ? bucket.pauiCourses : bucket.fsCourses;
      const idx = Number(t.dataset.idx);
      const field = t.dataset.field;
      arr[idx][field] = field === 'name' ? t.value : num(t.value);
      saveState();
      updateProgramComputedCells(computeAll(state));
      return;
    }

    const splitMap = {
      'split-paui-ui': ['paui', 'ui'], 'split-paui-creator': ['paui', 'creator'], 'split-paui-fs': ['paui', 'fs'],
      'split-fs-ui': ['fs', 'ui'], 'split-fs-creator': ['fs', 'creator'], 'split-fs-fs': ['fs', 'fs']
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
    if (t.dataset.action === 'op-prog') {
      state.operasional.programs[t.dataset.key][t.dataset.field] = Math.max(0, num(t.value));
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

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.getElementById('audit-modal').classList.add('hidden');
      document.getElementById('summary-all-modal').classList.add('hidden');
      closeExportMenu();
    }
  });

  // Boot
  initTheme();
  renderAll();
})();
