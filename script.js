let customerId = "", milkType = "";
let fat = 0, lr = 0, snf = 0, quantity = 0, amount = 0;

window.onload = () => {
  activate("screen1");
  const today = new Date();
  document.getElementById("dateDisplay").value = today.toLocaleDateString("en-GB");
};

/* === Screen Transition === */
function activate(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const t = document.getElementById(id);
  if (t) {
    const bg = t.getAttribute("data-bg");
    if (bg) t.style.backgroundImage = `url('${bg}')`;
    t.classList.add("active");
  }
}

/* === Help Modal === */
function openHelp() { document.getElementById("helpModal").classList.remove("hidden"); }
function closeHelp() { document.getElementById("helpModal").classList.add("hidden"); }

/* === Step 1 → Profile === */
function nextToProfile() {
  customerId = document.getElementById("customerId").value.trim();
  if (!customerId) { alert("Please enter Customer ID"); return; }
  document.getElementById("cidBadge").textContent = customerId;
  document.getElementById("cidField").textContent = customerId;
  activate("screen2");
}

/* === Select Milk → Analyze === */
function selectMilk(type) {
  milkType = type;
  activate("screenLoading");

  let progress = 0;
  const bar = document.getElementById("progressBar");
  const pct = document.getElementById("progressText");
  const msg = document.getElementById("loadingMsg");
  const steps = [
    "Analyzing FAT...",
    "Checking Lactometer Reading...",
    "Calculating SNF value...",
    "Finalizing results..."
  ];
  let stepIndex = 0;
  msg.textContent = steps[stepIndex];

  const interval = setInterval(() => {
    progress += 5;
    if (progress % 25 === 0 && stepIndex < steps.length - 1) {
      stepIndex++;
      msg.textContent = steps[stepIndex];
    }
    if (progress > 100) progress = 100;
    bar.style.width = progress + "%";
    pct.textContent = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        generateRandom();
        fillSummary();
        activate("screenSummary");
      }, 500);
    }
  }, 100);
}

/* === Generate Random Data === */
function generateRandom() {
  fat = (Math.random() * (6 - 3.5) + 3.5).toFixed(2);
  lr = Math.floor(Math.random() * (35 - 25) + 25);
  snf = (Math.random() * (9 - 7.5) + 7.5).toFixed(2);
  quantity = (Math.random() * (10 - 2) + 2).toFixed(1);

  const baseRate = milkType === "Buffalo" ? 45 : 38;
  const ratePerLitre = baseRate + (2.5 * fat + 1.2 * snf) / 10;
  amount = (ratePerLitre * quantity).toFixed(2);
}

/* === Fill Summary === */
function fillSummary() {
  document.getElementById("sumName").textContent = "USER";
  document.getElementById("sumId").textContent = customerId;
  document.getElementById("sumContact").textContent = "8876554320";
  document.getElementById("sumType").textContent = milkType;
  document.getElementById("sumQty").textContent = quantity;
  document.getElementById("sumFat").textContent = fat;
  document.getElementById("sumLr").textContent = lr;
  document.getElementById("sumSnf").textContent = snf;
  document.getElementById("sumAmt").textContent = amount;
}

/* === Print Receipt === */
function printReceipt() {
  const date = document.getElementById("dateDisplay").value;
  const html = `
    <div id="printArea">
      <h3 style="text-align:center;">🧾 MILK COLLECTION RECEIPT</h3>
      <p>Date: ${date}</p>
      <p>Name: USER</p>
      <p>Customer ID: ${customerId}</p>
      <p>Contact: 8876554320</p>
      <p>Milk Type: ${milkType}</p>
      <p>Quantity: ${quantity} L</p>
      <p>FAT: ${fat}%</p>
      <p>LR: ${lr}</p>
      <p>SNF: ${snf}%</p>
      <p><b>Total Amount: ₹${amount}</b></p>
      <hr>
      <p style="text-align:center;">Thank you! Visit again 🐄</p>
    </div>`;
    
  const printWin = window.open("", "_blank", "width=320,height=600");
  printWin.document.write(html);
  printWin.document.close();
  printWin.print();
  printWin.close();
}

/* === Restart to Home === */
function restart() {
  customerId = "";
  milkType = "";
  document.getElementById("customerId").value = "";
  activate("screen1");
}
