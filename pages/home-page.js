

// حالة المخاطر النشطة
var data = {
labels: ["منخفضة", "متوسطة", "مرتفعة", "عالية", "حرجة"],
datasets: [
  {
    label: "Dataset 1",
    data: [30, 15, 20, 25, 10],
    backgroundColor: ["#009B01", "#FEAE00", "#FE9901", "#FE0000", "#C80101"],
    hoverBackgroundColor: ["#009B01", "#FEAE00", "#FE9901", "#FE0000", "#C80101"],
  },
],
};

var config = {
type: "doughnut",
data: data,
options: {
  responsive: true,
  legend: {
    // display: false,
    position: "right",
  },
  title: {
    display: false,
    text: "Chart.js Doughnut Chart",
  },
  maintainAspectRatio: true,
},
};

var ctx= document.getElementById('myChart').getContext("2d");
new Chart(ctx, config);

//حالة  تقييم عدم الإلتزام
var data = {
labels: ["مطبق كلياً", "مطبق جزيئاً", "غير مطبق", "غير قابل للتطبيق"],
datasets: [
  {
    label: "Dataset 1",
    data: [30, 15, 20, 25],
    backgroundColor: ["#009B01", "#FEAE00", "#FE9901", "#FE0000"],
    hoverBackgroundColor: ["#009B01", "#FEAE00", "#FE9901", "#FE0000"],
  },
],
};

var config = {
type: "doughnut",
data: data,
options: {
  responsive: true,
  legend: {
    // display: false,
    position: "right",
  },
  title: {
    display: false,
    text: "Chart.js Doughnut Chart",
  },
  maintainAspectRatio: true,
},
};

var ctx = document.getElementById('myChart3').getContext("2d");
new Chart(ctx, config);

//قائمة الثغرات الأمنية
var data = {
labels: ["منخفضة", "متوسطة", "عالية", "حرجة"],
datasets: [
  {
    label: "Dataset 1",
    data: [30, 15, 25, 10],
    backgroundColor: ["#009B01", "#FEAE00", "#FE0000", "#C80101"],
    hoverBackgroundColor: ["#009B01", "#FEAE00", "#FE0000", "#C80101"],
  },
],
};

var config = {
type: "doughnut",
data: data,
options: {
  responsive: true,
  legend: {
    // display: false,
    position: "right",
  },
  title: {
    display: false,
    text: "Chart.js Doughnut Chart",
  },
  maintainAspectRatio: true,
},
};

var ctx = document.getElementById('myChart2').getContext("2d");
new Chart(ctx, config);

//قائمة  ثغرات اختبارات الإختراق
var data = {
labels: ["منخفضة", "متوسطة", "عالية", "حرجة"],
datasets: [
  {
    label: "Dataset 1",
    data: [30, 15, 25, 10],
    backgroundColor: ["#009B01", "#FEAE00", "#FE0000", "#C80101"],
    hoverBackgroundColor: ["#009B01", "#FEAE00", "#FE0000", "#C80101"],
  },
],
};

var config = {
type: "doughnut",
data: data,
options: {
  responsive: true,
  legend: {
    // display: false,
    position: "right",
  },
  title: {
    display: false,
    text: "Chart.js Doughnut Chart",
  },
  maintainAspectRatio: true,
},
};

var ctx = document.getElementById('doughnutChart3').getContext("2d");
new Chart(ctx, config);


//بلاغات الحوادث السيبرانية
var data = {
labels: ["منخفضة", "متوسطة", "عالية", "حرجة"],
datasets: [
  {
    label: "Dataset 1",
    data: [30, 15, 25, 10],
    backgroundColor: ["#009B01", "#FEAE00", "#FE0000", "#C80101"],
    hoverBackgroundColor: ["#009B01", "#FEAE00", "#FE0000", "#C80101"],
  },
],
};

var config = {
type: "doughnut",
data: data,
options: {
  responsive: true,
  legend: {
    // display: false,
    position: "right",
  },
  title: {
    display: false,
    text: "Chart.js Doughnut Chart",
  },
  maintainAspectRatio: true,
},
};

var ctx = document.getElementById('doughnutChart2').getContext("2d");
new Chart(ctx, config);

//ملاحظات حوكمة الصلاحيات والوصول
var data = {
labels: ["نشطة", "معالجة"],
datasets: [
  {
    label: "Dataset 1",
    data: [30, 15],
    backgroundColor: ["#009B01", "#FEAE00"],
    hoverBackgroundColor: ["#009B01", "#FEAE00"],
  },
],
};

var config= {
type: "doughnut",
data: data,
options: {
  responsive: true,
  legend: {
    // display: false,
    position: "right",
  },
  title: {
    display: false,
    text: "Chart.js Doughnut Chart",
  },
  maintainAspectRatio: true,
},
};

var ctx= document.getElementById('doughnutChart').getContext("2d");
new Chart(ctx, config);

// ملاحظات حماية  البيانات والخصوصية
var data = {
labels: ["نشطة", "معالجة"],
datasets: [
  {
    label: "Dataset 1",
    data: [30, 15],
    backgroundColor: ["#009B01", "#FEAE00"],
    hoverBackgroundColor: ["#009B01", "#FEAE00"],
  },
],
};

var config= {
type: "doughnut",
data: data,
options: {
  responsive: true,
  legend: {
    // display: false,
    position: "right",
  },
  title: {
    display: false,
    text: "Chart.js Doughnut Chart",
  },
  maintainAspectRatio: true,
},
};

var ctx= document.getElementById('doughnutChart4').getContext("2d");
new Chart(ctx, config);