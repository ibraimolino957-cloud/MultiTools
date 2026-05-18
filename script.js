/* ==================== GERADOR DE SENHAS ==================== */
// Referências dos elementos do DOM para o gerador de senhas
const passLengthSlider = document.getElementById('passLength');
const lengthSpan = document.getElementById('lengthValue');
const passOutput = document.getElementById('generatedPassword');
const upperCheck = document.getElementById('includeUpper');
const numCheck = document.getElementById('includeNumbers');
const symCheck = document.getElementById('includeSymbols');
const genBtn = document.getElementById('generateNewPass');
const copyBtn = document.getElementById('copyPassBtn');

/**
 * Função que gera uma senha aleatória baseada nas opções selecionadas
 * @returns {string} Senha gerada
 */
function generatePassword() {
  let lower = "abcdefghijklmnopqrstuvwxyz";
  let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let numbers = "0123456789";
  let symbols = "!@#$%&*()_+{}[]?/";
  let charset = lower;
  
  // Adiciona os caracteres conforme as opções marcadas
  if (upperCheck.checked) charset += upper;
  if (numCheck.checked) charset += numbers;
  if (symCheck.checked) charset += symbols;
  
  let length = parseInt(passLengthSlider.value);
  
  // Verifica se pelo menos uma opção foi selecionada
  if (charset === "") return "Selecione opções";
  
  // Gera a senha caractere por caractere
  let pwd = "";
  for (let i = 0; i < length; i++) {
    pwd += charset[Math.floor(Math.random() * charset.length)];
  }
  return pwd;
}

/**
 * Atualiza o campo de exibição com uma nova senha
 */
function updatePassword() { 
  passOutput.value = generatePassword(); 
}

// Verifica se os elementos existem antes de adicionar eventos (evita erros)
if (passLengthSlider) {
  // Evento: quando o slider do comprimento muda
  passLengthSlider.addEventListener('input', (e) => { 
    lengthSpan.innerText = e.target.value; 
    updatePassword(); 
  });
  
  // Evento: quando as checkboxes mudam
  upperCheck.addEventListener('change', updatePassword);
  numCheck.addEventListener('change', updatePassword);
  symCheck.addEventListener('change', updatePassword);
  
  // Evento: botão gerar nova senha
  if (genBtn) genBtn.addEventListener('click', updatePassword);
  
  // Evento: botão copiar senha
  if (copyBtn) {
    copyBtn.addEventListener('click', () => { 
      passOutput.select(); 
      document.execCommand('copy'); 
      alert('Senha copiada!'); 
    });
  }
  
  // Gera a primeira senha ao carregar a página
  updatePassword();
}

/* ==================== CALCULADORA DE MÉDIA ==================== */
const calcMediaBtn = document.getElementById('calcMediaBtn');

if (calcMediaBtn) {
  // Evento de clique no botão calcular média
  calcMediaBtn.addEventListener('click', () => {
    // Obtém os valores das notas
    let n1 = parseFloat(document.getElementById('nota1')?.value);
    let n2 = parseFloat(document.getElementById('nota2')?.value);
    let n3 = parseFloat(document.getElementById('nota3')?.value);
    let peso = parseFloat(document.getElementById('pesoMedia')?.value) || 1;
    
    // Soma as notas e conta quantas foram informadas
    let soma = n1 + n2;
    let count = 2;
    if (!isNaN(n3)) { 
      soma += n3; 
      count = 3; 
    }
    
    // Validação: pelo menos duas notas são obrigatórias
    if (isNaN(n1) || isNaN(n2)) {
      const resultDiv = document.getElementById('resultMedia');
      if (resultDiv) resultDiv.innerHTML = 'Por favor, insira pelo menos duas notas.';
      return;
    }
    
    // Calcula a média
    let media = soma / count;
    if (peso !== 1) media = (soma) / count * peso;
    
    // Exibe o resultado na tela
    const resultDiv = document.getElementById('resultMedia');
    if (resultDiv) resultDiv.innerHTML = `📊 Média ${count > 2 ? 'das três notas' : 'das duas notas'}: ${media.toFixed(2)}`;
  });
}

/* ==================== CONTADOR DE PALAVRAS ==================== */
const textArea = document.getElementById('textAreaCount');
const wordSpan = document.getElementById('wordCount');
const charSpan = document.getElementById('charCount');
const lineSpan = document.getElementById('lineCount');

/**
 * Função que atualiza as estatísticas do texto em tempo real
 * Conta palavras, caracteres e linhas
 */
function updateStats() {
  if (!textArea) return;
  let txt = textArea.value;
  
  // Contagem de caracteres
  if (charSpan) charSpan.innerText = txt.length;
  
  // Contagem de palavras (divide por espaços em branco)
  let words = txt.trim() === "" ? 0 : txt.trim().split(/\s+/).length;
  if (wordSpan) wordSpan.innerText = words;
  
  // Contagem de linhas (quebra por \n, \r\n ou \r)
  let lines = txt.split(/\r\n|\r|\n/).length;
  if (lineSpan) lineSpan.innerText = lines;
}

// Verifica se o textarea existe antes de adicionar o evento
if (textArea) {
  textArea.addEventListener('input', updateStats);
  updateStats(); // Executa a primeira vez
}

/* ==================== CALCULADORA IP ==================== */
const calcIPBtn = document.getElementById('calcIPBtn');

if (calcIPBtn) {
  // Evento de clique no botão analisar rede
  calcIPBtn.addEventListener('click', () => {
    let ip = document.getElementById('ipAddress')?.value.trim();
    let cidr = parseInt(document.getElementById('cidrMask')?.value);
    
    // Expressão regular para validar IPv4
    const ipPattern = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const ipResult = document.getElementById('ipResult');
    
    // Valida o formato do IP
    if (!ipPattern.test(ip)) {
      if (ipResult) ipResult.innerHTML = '❌ IPv4 inválido. Ex: 192.168.0.1';
      return;
    }
    
    // Valida o CIDR (entre 0 e 32)
    if (isNaN(cidr) || cidr < 0 || cidr > 32) cidr = 24;
    
    // Converte IP para número inteiro de 32 bits
    const ipParts = ip.split('.').map(Number);
    let ipInt = (ipParts[0] << 24) + (ipParts[1] << 16) + (ipParts[2] << 8) + ipParts[3];
    
    // Calcula a máscara de rede
    let mask = ~((1 << (32 - cidr)) - 1) >>> 0;
    
    // Calcula endereço de rede e broadcast
    let network = ipInt & mask;
    let broadcast = network | (~mask >>> 0);
    
    /**
     * Converte um número inteiro de 32 bits para formato IPv4 (xx.xx.xx.xx)
     * @param {number} intIp - IP em formato inteiro
     * @returns {string} IP formatado
     */
    function intToIp(intIp) { 
      return [(intIp >>> 24) & 255, (intIp >>> 16) & 255, (intIp >>> 8) & 255, intIp & 255].join('.'); 
    }
    
    // Exibe os resultados da análise
    if (ipResult) {
      ipResult.innerHTML = `🌐 Rede: ${intToIp(network)}/${cidr}<br>📡 Broadcast: ${intToIp(broadcast)}<br>🔢 Total IPs: ${Math.pow(2, 32-cidr)}`;
    }
  });
}

/* ==================== FORMULÁRIO DE CONTACTO ==================== */
const contactForm = document.getElementById('contactForm');
const feedbackDiv = document.getElementById('formFeedback');

if (contactForm) {
  // Evento de envio do formulário
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Previne o recarregamento da página
    
    // Obtém os valores dos campos
    let name = document.getElementById('contactName')?.value.trim();
    let email = document.getElementById('contactEmail')?.value.trim();
    let msg = document.getElementById('contactMsg')?.value.trim();
    
    // Validação: todos os campos devem estar preenchidos
    if (!name || !email || !msg) {
      if (feedbackDiv) feedbackDiv.innerHTML = '<span class="text-danger">Preencha todos os campos.</span>';
      return;
    }
    
    // Validação básica de email (presença do @)
    if (!email.includes('@')) {
      if (feedbackDiv) feedbackDiv.innerHTML = '<span class="text-danger">Email inválido.</span>';
      return;
    }
    
    // Mensagem de sucesso
    if (feedbackDiv) feedbackDiv.innerHTML = '<span class="text-success">✓ Mensagem enviada! Entraremos em breve.</span>';
    
    // Limpa o formulário
    contactForm.reset();
    
    // Remove a mensagem de feedback após 3 segundos
    setTimeout(() => { if (feedbackDiv) feedbackDiv.innerHTML = ''; }, 3000);
  });
}

/* ==================== SCROLL SUAVE PARA LINKS INTERNOS ==================== */
// Seleciona todos os links que começam com # e adiciona o comportamento de scroll suave
document.querySelectorAll('.nav-link, .btn-explore, footer a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const hash = this.getAttribute('href');
    if (hash && hash !== '#' && hash.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ==================== ALTERNAR MODO CLARO/ESCURO ==================== */
const themeToggle = document.getElementById('themeToggle');
const themeText = document.getElementById('themeText');
const themeIcon = themeToggle?.querySelector('i');

// Verifica preferência salva no localStorage
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-mode');
  if (themeText) themeText.innerText = 'Modo Claro';
  if (themeIcon) themeIcon.className = 'bi bi-sun';
}

// Evento de clique no botão
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('theme', 'dark');
      if (themeText) themeText.innerText = 'Modo Claro';
      if (themeIcon) themeIcon.className = 'bi bi-sun';
    } else {
      localStorage.setItem('theme', 'light');
      if (themeText) themeText.innerText = 'Modo Escuro';
      if (themeIcon) themeIcon.className = 'bi bi-moon-stars';
    }
  });
}