
const perguntas = ['Tem dificuldade em manter a atenção em atividades escolares?', 'Se distrai facilmente com sons ou estímulos externos?', 'Esquece recados ou instruções com frequência?', 'Evita tarefas que exigem esforço mental prolongado?', 'Apresenta inquietação motora excessiva?', 'Levanta-se frequentemente quando deveria permanecer sentado?', 'Interrompe conversas ou atividades de outras pessoas?', 'Tem dificuldade em esperar a sua vez?', 'Age impulsivamente em situações cotidianas?', 'Fica frustrado com facilidade?', 'Apresenta crises emocionais intensas?', 'Tem dificuldade em seguir regras simples?', 'Mostra resistência a mudanças de rotina?', 'Tem dificuldades em interações sociais?', 'Prefere brincar sozinho por longos períodos?', 'Evita contato visual durante conversas?', 'Apresenta movimentos repetitivos?', 'Demonstra sensibilidade excessiva a sons ou texturas?', 'Tem dificuldade em compreender emoções alheias?', 'Repete palavras ou frases com frequência?', 'Tem atraso no desenvolvimento da linguagem?', 'Demonstra hiperfoco em assuntos específicos?', 'Apresenta dificuldade em organização?', 'Perde objetos com frequência?', 'Tem dificuldade em concluir tarefas iniciadas?', 'Apresenta comportamento opositor?', 'Mostra dificuldades de adaptação em ambientes novos?', 'Tem dificuldade em brincar de forma imaginativa?', 'Apresenta rigidez comportamental?', 'Demonstra dificuldades em autorregulação emocional?'];
const quiz = document.getElementById("quiz");
let total = 0;

perguntas.forEach((p,i)=>{
quiz.innerHTML += `
<div class="q">
<p><strong>${i+1}. ${p}</strong></p>
<select onchange="total += parseInt(this.value)">
<option value="0">Nunca</option>
<option value="1">Raramente</option>
<option value="2">Às vezes</option>
<option value="3">Frequentemente</option>
<option value="4">Sempre</option>
</select>
</div>`;
});

function finalizarQuiz(){
localStorage.setItem("resultadoQuiz", total);
window.location.href = "pagamento.html";
}
