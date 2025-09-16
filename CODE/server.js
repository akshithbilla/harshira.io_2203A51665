// Function: convert string value in given base -> decimal
function baseToDecimal(val, base) {
  return parseInt(val, base);
}

// Gaussian elimination solver
function solvePolynomial(points, k) {
  let A = Array.from({ length: k }, () => Array(k).fill(0));
  let b = Array(k).fill(0);

  for (let i = 0; i < k; i++) {
    let x = points[i][0];
    let y = points[i][1];
    b[i] = y;

    let powx = 1;
    for (let j = 0; j < k; j++) {
      A[i][j] = powx;
      powx *= x;
    }
  }

  // Gaussian elimination
  for (let i = 0; i < k; i++) {
    // Pivot
    let maxRow = i;
    for (let r = i + 1; r < k; r++) {
      if (Math.abs(A[r][i]) > Math.abs(A[maxRow][i])) maxRow = r;
    }
    [A[i], A[maxRow]] = [A[maxRow], A[i]];
    [b[i], b[maxRow]] = [b[maxRow], b[i]];

    // Normalize row
    let diag = A[i][i];
    for (let j = 0; j < k; j++) A[i][j] /= diag;
    b[i] /= diag;

    // Eliminate
    for (let r = 0; r < k; r++) {
      if (r !== i) {
        let factor = A[r][i];
        for (let j = 0; j < k; j++) A[r][j] -= factor * A[i][j];
        b[r] -= factor * b[i];
      }
    }
  }

  return b; // coefficients
}

// ----------------- Example Run -----------------

let input = {
  "keys": { "n": 4, "k": 3 },
  "1": { "base": "10", "value": "4" },
  "2": { "base": "2", "value": "111" },
  "3": { "base": "10", "value": "12" },
  "4": { "base": "4", "value": "213" }
};

let n = input.keys.n;
let k = input.keys.k;

// Decode values
let points = [];
for (let i = 1; i <= n; i++) {
  let base = parseInt(input[i].base);
  let value = input[i].value;
  let y = baseToDecimal(value, base);
  let x = i; // assume x = index
  points.push([x, y]);
}

let coeffs = solvePolynomial(points, k);

console.log("Coefficients:", coeffs.map(c => c.toFixed(2)).join(" "));
