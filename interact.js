function mudarconteudo (opcao) { /*criar a função que muda o conteúdo da página ao apertar um botão*/
    const mudabotao = document.getElementById('botaoselecionarconteudo'); /*seleciona a div que contém o conteúdo inicial do site e o armazena na variável mudabotao*/
    
    mudabotao.classList.remove("estilo-quemsou", "estilo-formacao", "estilo-portifolio", "estilo-contato"); /*sempre que interagir com o botão novamente,
    remove todas as classes de estilo aplicadas a ele para que não ocorra um acúmulo entre elas*/
    
    switch(opcao) { /*cria um switch para cada opção de botão, que ao ser clicado, altera o conteúdo da div mudabotao (que agora tem conteúdo igual a div botaoselecionarconteudo */
       
        case 'quem_eu_sou': /*Cria a minha descrição, com foto*/
            mudabotao.innerHTML =` 
            <p>Meu nome é Gustavo, tenho 22 anos e estou cursando Engenharia de Software pela Uninter.</p>
            <p>Gosto de ler, jogar com uns amigos, praticar calistenia, correr, ter uma conversa boa, sair pra jantar e conhecer lugares novos.</p>
            <img src="imagens/fotodeperfil.jpeg" alt="Foto do Gustavo" width="450" style="display: block; margin: 30px auto;">
            <p class ="paragrafouropreto">Este sou eu visitando Ouro Preto, uma cidade histórica de Minas Gerais.</p>`;
            mudabotao.classList.add("estilo-quemsou"); /*adiciona a classe estilo-quemsou ao botão*/
            break;
            
        case 'minha_formacao':  /*Cria a minha formação educacional*/
            mudabotao.innerHTML =`
            <p>Tenho o ensino médio completo e também uma formação técnica na área de mineração,
             o que me proporcionou conhecimentos práticos e teóricos do setor. Atualmente, 
             estou me aproximando de completar meu primeiro ano na faculdade de Engenharia de Software, 
             buscando consolidar habilidades em programação, desenvolvimento de sistemas e resolução de problemas complexos. 
             Além disso, possuo um nível de inglês intermediário-avançado, o que me permite compreender textos técnicos, 
             me comunicar de forma eficaz e acompanhar conteúdos acadêmicos e profissionais no idioma. </p>
            `
            ;
            mudabotao.classList.add("estilo-formacao"); /*adiciona a classe .estilo-formacao ao botão*/
            break;

        case 'meu_portifolio': /*Cria o meu portfólio com dois botões, estes personalizados no CSS, que redirecionam para dois projetos simples,*/
            mudabotao.innerHTML = `
            <h3>Meu Portfólio</h3>
            <p>Meus dois últimos projetos:</p>
            <button onclick="window.open('https://gustassg.github.io/fotosscooby/', '_blank')">Fotos do meu cachorro 🐶</button>
            <button onclick="window.open('https://gustassg.github.io/jogospreferidos/', '_blank')">Alguns dos meus jogos preferidos 🎮</button>
        `;        
            mudabotao.classList.add("estilo-portifolio"); /*adiciona a classe .estilo-portifolio ao botão*/
            break;
        
        case 'contato': /*Cria o formulário de contato, personalizado pelo CSS*/
            mudabotao.innerHTML =`
                <h3>Entre em contato comigo</h3>
                <form>
                    <input type="text" name="nome" placeholder="Seu nome" required>
                    <input type="email" name="email" placeholder="Seu email" required>
                    <textarea name="mensagem" placeholder="Sua mensagem" rows="5" required></textarea>
                    <button type="submit">Enviar</button>
                </form>
            `;
            mudabotao.classList.add("form-contato");
            break;
    }
}
            