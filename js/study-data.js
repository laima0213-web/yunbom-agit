/* 🗺️ 두근두근 퀘스트 데이터 합치기
   조각 파일(study-data-g5a1/g5a2/g5b1/g5b2/g6a/g6b/g2a/g2b/g3a/g3b.js)이
   window.STUDY_TERMS.k1 / .k2 에 넣어 둔 학기 조각을 하나의 STUDY_DATA로 묶는다. */
(function () {
  var T = window.STUDY_TERMS || { k1: [], k2: [] };
  function merge(list) {
    var out = [], by = {};
    (list || []).forEach(function (f) {
      if (!by[f.id]) {
        by[f.id] = { id: f.id, tab: f.tab || f.label || f.id, label: f.label || f.tab || f.id, groups: [] };
        out.push(by[f.id]);
      }
      var t = by[f.id];
      (f.groups || []).forEach(function (g) {
        var hit = null;
        t.groups.forEach(function (x) { if (x.g === g.g) hit = x; });
        if (hit) hit.units = hit.units.concat(g.units);
        else t.groups.push({ g: g.g, units: g.units.slice() });
      });
    });
    return out;
  }
  window.STUDY_DATA = {
    k1: {
      grade: "초5 → 예비초6",
      curriculum: "2022 개정 교육과정 · 국어·영어·사회·과학·수학",
      terms: merge(T.k1)
    },
    k2: {
      grade: "초2 → 예비초3",
      curriculum: "2022 개정 교육과정 · 국어·수학·통합 → 국어·영어·사회·과학·수학",
      terms: merge(T.k2)
    }
  };
})();
