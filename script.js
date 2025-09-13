// GRÁFICO DE LINHA (Passos da Semana)
const ctxLine = document.getElementById("lineChart").getContext("2d");
const lineChart = new Chart(ctxLine, {
  type: "line",
  data: {
    labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
    datasets: [{
      label: "Passos",
      data: [8450, 9120, 7800, 10200, 9800, 11000, 9500],
      borderColor: "#60A5FA",
      backgroundColor: "rgba(96,165,250,0.2)",
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: false
  }
});
window.addEventListener('scroll', function() {
  window.scrollTo(0, 0);
});

// GRÁFICO DE PIZZA (Distribuição de Nutrientes)
const ctxPie = document.getElementById("pieChart").getContext("2d");
const pieChart = new Chart(ctxPie, {
  type: "pie",
  data: {
    labels: ["Carboidratos", "Proteínas", "Gorduras"],
    datasets: [{
      data: [50, 30, 20],
      backgroundColor: ["#3B82F6", "#22C55E", "#F87171"]
    }]
  },
 options: {
    responsive: false,
    plugins: {
      legend: {
        display: true,
        position: 'right',      // legenda do lado direito
        align: 'center',
        labels: {
          color: '#FFFFFF',    // texto da legenda branco
          boxWidth: 50,
          padding: 20,

        }
      }
    }
  }
});

// FILTRO DE BUSCA NA TABELA
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", function () {
  const filter = this.value.toLowerCase();
  const rows = document.querySelectorAll("#tableBody tr");
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    row.style.display = text.includes(filter) ? "" : "none";
  });
});
