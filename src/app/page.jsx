import styles from "./page.module.css";

export default function Home() {
    return (
        <div className={styles.main}>
            <h1 className={styles.titulo}>
                Next
            </h1>
            <h3 className={styles.texto}>O Next.js é um framework web robusto baseado em React criado pela Vercel. Ele serve para adicionar estrutura, otimizações automáticas e recursos avançados — como renderização no servidor (SSR) e roteamento por arquivos — a projetos que utilizam componentes de interface do React.Principais Recursos e VantagensRenderização Híbrida: Suporte integrado para renderização no lado do servidor (SSR), geração estática (SSG) e renderização no cliente (CSR) conforme a necessidade de cada página.Roteamento Automático: O gerenciamento de rotas é feito de forma direta pela estrutura de pastas e arquivos do projeto, eliminando configurações manuais complexas.Otimização de Performance: Divisão automática de código e carregamento inteligente de imagens e recursos visuais.Recursos Full-stack: Permite criar rotas de API diretamente no backend da aplicação para conectar com serviços de forma segura.</h3>
        </div>

    );
}