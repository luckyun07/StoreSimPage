const ctx = document.getElementById('myChart');

fetch('https://store-sim-stats-default-rtdb.asia-southeast1.firebasedatabase.app/CustomerData.json')
//fetch('CustomerData.json')
.then(function(response){
    if(response.ok == true){
        return response.json();
    }
    else{
      return "nope";
    }
})
.then(function(data){
    console.log(data);
    createChart(data,'bar');
})

function createChart(data, type){
  new Chart(ctx, {
    type: type,
    data: {
      labels: data.map(row => row.name),
      datasets: [{
        label: 'Score',
        data: data.map(row => row.score),
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      },
      maintainAspectRatio: false
    }
  });
}