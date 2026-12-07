async function main() {
    const rateEl = document.getElementById('rate');
    const dateEl = document.getElementById('date');
  
    try {
      const url = 'https://api.nbrb.by/exrates/rates/USD?parammode=2';
      const response = await fetch(url);
  
      if (!response.ok) {
        throw new Error(`Ошибка HTTP: ${response.status}`);
      }
  
      const data = await response.json();
  
      rateEl.textContent = `${data.Cur_Scale} ${data.Cur_Abbreviation} = ${data.Cur_OfficialRate} BYN`;
  
      const formattedDate = new Date(data.Date).toLocaleDateString('ru-RU');
      dateEl.textContent = `Актуально на ${formattedDate}`;
  
    } catch (error) {
      console.error('Братан, тут ошибка!', error);
      rateEl.textContent = 'Не удалось загрузить курс';
      rateEl.classList.add('error');
    }
  }
  
  main();
