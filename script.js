document.getElementById('resultButton').addEventListener('click', function() {
  const question1Value = document.getElementById('question1').value;
  const result = document.getElementById('result');
  result.innerHTML = `نتیجه سوال 1: ${question1Value}`;
});
