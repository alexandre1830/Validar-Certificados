
    // ===== 1. Ler o ID da URL =====
    // Exemplo de URL: /certificado?id=HT-2026-001
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    // ===== 2. Função para formatar a data (YYYY-MM-DD -> DD de Mês de YYYY) =====
    function formatarData(iso) {
      const meses = ['janeiro','fevereiro','março','abril','maio','junho',
                     'julho','agosto','setembro','outubro','novembro','dezembro'];
      const [ano, mes, dia] = iso.split('-');
      return `${parseInt(dia)} de ${meses[parseInt(mes)-1]} de ${ano}`;
    }

    // ===== 3. Renderizar certificado válido =====
    function mostrarValido(cert) {
      document.getElementById('conteudo').innerHTML = `
        <div class="status valido">
          <div class="icone">
            <svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h1>Certificado autêntico</h1>
          <p>Emitido oficialmente por Hey, Teacher!™</p>
        </div>
        <div class="corpo">
          <div class="campo">
            <span class="rotulo">Aluno</span>
            <span class="valor destaque">${cert.aluno}</span>
          </div>
          <div class="campo">
            <span class="rotulo">Nível CEFR atingido</span>
            <span class="valor destaque">${cert.nivel}</span>
          </div>
          <div class="campo">
            <span class="rotulo">Carga horária</span>
            <span class="valor">${cert.horas} horas</span>
          </div>
          <div class="campo">
            <span class="rotulo">Data de emissão</span>
            <span class="valor">${formatarData(cert.emissao)}</span>
          </div>
          <div class="campo">
            <span class="rotulo">Código do certificado</span>
            <span class="valor" style="font-family: 'Courier New', monospace; font-size: 1rem;">${id}</span>
          </div>
        </div>
      `;
    }

    // ===== 4. Renderizar erro =====
    function mostrarErro(tipo) {
      const mensagens = {
        sem_id: {
          titulo: 'ID não informado',
          texto: 'Esta página precisa de um código de certificado para realizar a verificação.'
        },
        nao_encontrado: {
          titulo: 'Certificado não localizado',
          texto: 'Não encontramos nenhum certificado emitido com o seguinte código:'
        },
        erro_carregar: {
          titulo: 'Erro na verificação',
          texto: 'Não foi possível consultar a base de certificados. Tente novamente em instantes.'
        }
      };
      const m = mensagens[tipo];
      document.getElementById('conteudo').innerHTML = `
        <div class="status invalido">
          <div class="icone">
            <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </div>
          <h1>${m.titulo}</h1>
          <p>Verifique o código ou contate o emissor.</p>
        </div>
        <div class="erro-corpo">
          <p>${m.texto}</p>
          ${tipo === 'nao_encontrado' ? `<span class="id-buscado">${id}</span>` : ''}
        </div>
      `;
    }

    // ===== 5. Buscar no JSON e decidir o que mostrar =====
    async function verificar() {
      if (!id) {
        mostrarErro('sem_id');
        return;
      }
      try {
        const resp = await fetch('certificados.json');
        const dados = await resp.json();
        const cert = dados[id];
        if (cert) {
          mostrarValido(cert);
        } else {
          mostrarErro('nao_encontrado');
        }
      } catch (e) {
        mostrarErro('erro_carregar');
      }
    }

    verificar();