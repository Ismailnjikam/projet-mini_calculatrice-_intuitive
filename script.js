function calculer() {
  let expr = calc.resultat.value;

  // Remplacer les fonctions trigonométriques par les fonctions JS
  expr = expr.replace(/sin\(/g, "Math.sin(");
  expr = expr.replace(/cos\(/g, "Math.cos(");
  expr = expr.replace(/tan\(/g, "Math.tan(");
  expr = expr.replace(/asin\(/g, "Math.asin(");
  expr = expr.replace(/acos\(/g, "Math.acos(");
  expr = expr.replace(/atan\(/g, "Math.atan(");

  // Remplacer √ par Math.sqrt
  expr = expr.replace(/√\(/g, "Math.sqrt(");

  // Factorielle
  expr = expr.replace(/(\d+)!/g, (match, n) => factorielle(n));

  // Combinaison
  expr = expr.replace(/C\((\d+),(\d+)\)/g, (match, n, k) => {
    n = parseInt(n); k = parseInt(k);
    return factorielle(n) / (factorielle(k) * factorielle(n - k));
  });

  // Arrangement
  expr = expr.replace(/A\((\d+),(\d+)\)/g, (match, n, k) => {
    n = parseInt(n); k = parseInt(k);
    return factorielle(n) / factorielle(n - k);
  });

  try {
    calc.resultat.value = eval(expr);
  } catch (e) {
    calc.resultat.value = "Erreur";
  }
}
