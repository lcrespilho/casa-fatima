{
  const $ = (s) => document.querySelector(s);
  const CHAVE = "casa-fatima-sacola";
  const MAX = 99;
  const dinheiro = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const produto = (id) => PRODUTOS.find((p) => p.id === id);
  const link = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
  const limitar = (n) => Math.min(MAX, Math.max(1, n));

  // Sacola: lista de { id, sabor, qtd }, guardada no navegador do cliente.
  const ler = () => {
    try {
      const dados = JSON.parse(localStorage.getItem(CHAVE));
      return dados
        .filter((i) => {
          const p = produto(i.id);
          return p && Number.isInteger(i.qtd) && i.qtd > 0 &&
            (p.sabores.length ? p.sabores.includes(i.sabor) : !i.sabor);
        })
        .map((i) => ({ id: i.id, sabor: i.sabor || "", qtd: limitar(i.qtd) }));
    } catch {
      return [];
    }
  };
  let sacola = ler();

  const seletor = (qtd, nome) => `
    <span class="qtd" role="group" aria-label="Quantidade de ${esc(nome)}">
      <button type="button" data-passo="-1" aria-label="Diminuir">&minus;</button>
      <output>${qtd}</output>
      <button type="button" data-passo="1" aria-label="Aumentar">+</button>
    </span>`;

  $("#grade").innerHTML = PRODUTOS.map((p) => `
    <article class="produto" id="${p.id}" data-id="${p.id}" style="--cor:${p.cor}">
      <img src="${esc(p.imagem)}" width="640" height="410" loading="lazy" alt="${esc(p.nome)}">
      <h3>${esc(p.nome)}</h3>
      <p class="resumo">${esc(p.resumo)}</p>
      <dl>
        <div><dt>Ingredientes</dt><dd>${esc(p.ingredientes)}</dd></div>
        <div><dt>Modo de preparo</dt><dd>${esc(p.preparo)}</dd></div>
      </dl>
      <div class="compra">
        ${p.sabores.length ? `<label>Sabor <select id="sabor-${p.id}">${p.sabores.map((s) => `<option>${esc(s)}</option>`).join("")}</select></label>` : ""}
        <span class="preco">${p.preco == null ? "Preço sob consulta" : dinheiro(p.preco)}</span>
        ${seletor(1, p.nome)}
        <button type="button" class="botao escuro" data-adicionar>Adicionar à sacola</button>
      </div>
    </article>`).join("");

  const atualizarLink = () => {
    const linhas = sacola.map((i) => `• ${i.qtd}x ${produto(i.id).nome}${i.sabor ? ` (${i.sabor})` : ""}`);
    const obs = $("#obs").value.trim();
    $("#enviar").href = link(
      `Olá, Fátima! Vi no site da Casa Fátima e quero encomendar:\n\n${linhas.join("\n")}` +
      (obs ? `\n\nObservações: ${obs}` : "") +
      "\n\nPode me passar o valor total e as opções de entrega?"
    );
  };

  const desenhar = () => {
    try { localStorage.setItem(CHAVE, JSON.stringify(sacola)); } catch { /* navegação privada */ }
    const n = sacola.reduce((s, i) => s + i.qtd, 0);
    $("#contador").textContent = n;
    $("#abrir-sacola").setAttribute("aria-label", `Sacola, ${n} ${n === 1 ? "item" : "itens"}`);
    $("#resumo").hidden = !n;
    $("#itens").innerHTML = n ? sacola.map((i, k) => {
      const p = produto(i.id);
      return `<div class="item" data-k="${k}" style="--cor:${p.cor}">
        <img src="${esc(p.imagem)}" alt="">
        <div><strong>${esc(p.nome)}</strong>
          <small>${i.sabor ? esc(i.sabor) + " · " : ""}${p.preco == null ? "Preço sob consulta" : dinheiro(p.preco * i.qtd)}</small>
          <div class="linha">${seletor(i.qtd, p.nome)}<button type="button" class="remover" aria-label="Remover ${esc(p.nome)}">Remover</button></div>
        </div></div>`;
    }).join("") : `<div class="vazia"><p>Ainda não há nada aqui. Escolha um produto para começar o pedido.</p><button type="button" class="botao rosa" data-fechar>Ver os produtos</button></div>`;
    const todosComPreco = sacola.every((i) => produto(i.id).preco != null);
    $("#total").textContent = todosComPreco
      ? `Total: ${dinheiro(sacola.reduce((s, i) => s + i.qtd * produto(i.id).preco, 0))}, sem entrega.`
      : "O valor e a entrega são combinados pelo WhatsApp.";
    atualizarLink();
  };

  const modal = $("#sacola");

  $("#grade").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const card = b.closest(".produto");
    const saida = card.querySelector("output");
    if (b.dataset.passo) {
      saida.textContent = limitar(Number(saida.textContent) + Number(b.dataset.passo));
      return;
    }
    const id = card.dataset.id;
    const sabor = card.querySelector("select")?.value || "";
    const qtd = Number(saida.textContent);
    const item = sacola.find((i) => i.id === id && i.sabor === sabor);
    if (item) item.qtd = limitar(item.qtd + qtd);
    else sacola.push({ id, sabor, qtd });
    saida.textContent = 1;
    desenhar();
    modal.showModal();
  });

  $("#itens").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if ("fechar" in b.dataset) {
      modal.close();
      $("#produtos").scrollIntoView();
      return;
    }
    const k = Number(b.closest(".item").dataset.k);
    const passo = Number(b.dataset.passo || 0);
    if (!passo || sacola[k].qtd + passo < 1) sacola.splice(k, 1);
    else sacola[k].qtd = limitar(sacola[k].qtd + passo);
    desenhar();
    // Redesenhar apaga o botão clicado; devolve o foco para quem usa teclado.
    ($(`.item[data-k="${k}"] [data-passo="${passo}"]`) || $("#fechar-sacola")).focus();
  });

  $("#obs").addEventListener("input", atualizarLink);
  $("#abrir-sacola").addEventListener("click", () => modal.showModal());
  $("#fechar-sacola").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    if (e.target !== modal) return;
    if (e.clientX < modal.getBoundingClientRect().left) modal.close();
  });
  // Mantém a sacola igual em outras abas abertas.
  addEventListener("storage", (e) => { if (e.key === CHAVE) { sacola = ler(); desenhar(); } });

  document.querySelectorAll("[data-conversa]").forEach((a) => {
    a.href = link("Olá, Fátima! Vi o site da Casa Fátima e gostaria de saber mais sobre os produtos.");
  });

  desenhar();
}
