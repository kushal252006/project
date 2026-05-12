const cropData = {
  rice: {
    name: 'Rice (ಭತ್ತ)',
    months: ['grow','grow','','','','sow','sow','grow','grow','harvest','harvest','']
  },
  wheat: {
    name: 'Wheat (ಗೋಧಿ)',
    months: ['grow','grow','harvest','harvest','','','','','','','sow','sow']
  },
  maize: {
    name: 'Maize (ಜೋಳ)',
    months: ['','','','','','sow','sow','grow','grow','harvest','harvest','']
  },
  tomato: {
    name: 'Tomato (ಟೊಮೇಟೊ)',
    months: ['harvest','harvest','','','','sow','sow','grow','grow','grow','harvest','harvest']
  },
  cotton: {
    name: 'Cotton (ಹತ್ತಿ)',
    months: ['','','','','sow','sow','grow','grow','grow','harvest','harvest','harvest']
  },
  sugarcane: {
    name: 'Sugarcane (ಕಬ್ಬು)',
    months: ['sow','sow','grow','grow','grow','grow','grow','grow','grow','grow','harvest','harvest']
  },
  ragi: {
    name: 'Ragi (ರಾಗಿ)',
    months: ['','','','','','','sow','sow','grow','grow','harvest','']
  },
  groundnut: {
    name: 'Groundnut (ಶೇಂಗಾ)',
    months: ['','','','','','sow','sow','grow','grow','harvest','','']
  }
};

const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function updateCalendar() {
  const crop = document.getElementById('crop-select').value;
  const grid = document.getElementById('calendar-grid');
  const legend = document.getElementById('calendar-legend');

  if (!crop) {
    grid.innerHTML = '';
    legend.style.display = 'none';
    return;
  }

  const data = cropData[crop];
  grid.innerHTML = '';

  data.months.forEach((status, index) => {
    const cell = document.createElement('div');
    cell.className = 'month-cell' + (status ? ' ' + status : '');
    cell.innerHTML = `<div>${monthNames[index]}</div>`;
    grid.appendChild(cell);
  });

  legend.style.display = 'flex';
}