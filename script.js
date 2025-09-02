document.getElementById('girlmath').addEventListener('submit', function(e){
    e.preventDefault();
    
    const price = parseFloat(document.getElementById('price').value) || 0;
    const discount = parseFloat(document.getElementById('discount').value) || 0;
    const resale = parseFloat(document.getElementById('resale').value) || 0;
    const uses = parseFloat(document.getElementById('uses').value) || 1;
    
    const afterDiscount = price - (price * discount / 100);
    const finalCost = afterDiscount - resale;
    const costPerUse = finalCost / (uses <= 0 ? 1 : uses);
    
    const fmt = v => v.toLocaleString('pl-PL', {minimumFractionDigits:2, maximumFractionDigits:2});
    
    document.getElementById('result').innerHTML =
    `Po rabacie i odsprzedaży: <strong>${fmt(finalCost)} zł</strong><br>` +
    `Koszt na użycie: <strong>${fmt(costPerUse)} zł</strong>`;
    });