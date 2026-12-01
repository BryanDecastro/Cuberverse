import type { legalEn } from './legal.en'
import type { Widen } from './en'

/**
 * Termos de Uso e Política de Privacidade (Português BR).
 * RASCUNHO escrito a partir do que o site realmente faz. Peça uma revisão antes de depender dele juridicamente.
 * Deve espelhar legal.en.ts.
 */
export const legalPt: Widen<typeof legalEn> = {
  kicker: 'Legal',
  updated: 'Última atualização: 30 de novembro de 2026',
  contact: 'Dúvidas sobre estes termos ou sobre seus dados: {email}.',
  seeAlso: 'Veja também',
  terms: {
    title: 'Termos de Uso',
    intro:
      'Estes termos explicam como você pode usar o CubeVerse, um site gratuito e independente para aprender a resolver o Cubo Mágico e cronometrar suas resoluções. Ao criar uma conta ou usar o site, você concorda com eles.',
    sections: [
      {
        h: '1. O que o CubeVerse oferece',
        p: [
          'Aulas para iniciantes, um timer de speedcubing, estatísticas das suas resoluções e páginas sobre a história do cubo e a WCA.',
          'O site é gratuito. Não há planos, pagamentos ou assinaturas.',
        ],
      },
      {
        h: '2. Sua conta',
        p: [
          'A conta serve apenas para manter seus tempos e o progresso das aulas sincronizados entre aparelhos. Todo o resto funciona sem ela.',
          'Use um e-mail real ao qual você tenha acesso, não compartilhe sua senha e avise se achar que outra pessoa usou sua conta. Você é responsável pelo que acontece nela.',
          'Você pode excluir sua conta a qualquer momento na página do seu perfil. Ao excluir, seus tempos e seu progresso nas aulas são apagados dos nossos servidores.',
        ],
      },
      {
        h: '3. Uso permitido',
        p: [
          'Não tente invadir, sobrecarregar ou contornar a segurança do site, acessar contas ou dados de outras pessoas, nem usar o site para qualquer coisa ilegal.',
          'Podemos suspender ou remover contas que descumpram essas regras.',
        ],
      },
      {
        h: '4. Conteúdo e marcas',
        p: [
          'As aulas, textos, design e código do CubeVerse pertencem ao projeto. Você pode usá-los para o seu próprio aprendizado; não copie o site nem republique o conteúdo como se fosse seu.',
          'Rubik’s Cube é marca registrada da Spin Master Ltd. O CubeVerse é um projeto independente, sem vínculo com a Rubik’s ou com a World Cube Association. Recordes e fatos históricos são apenas informativos; os resultados oficiais são os publicados pela WCA.',
        ],
      },
      {
        h: '5. Sem garantias',
        p: [
          'O CubeVerse é oferecido “no estado em que se encontra”. Trabalhamos para mantê-lo no ar e seus dados seguros, mas não podemos prometer que o site estará sempre disponível ou livre de erros. Guarde sua própria cópia do que não pode perder.',
          'Na medida permitida pela lei, o CubeVerse não se responsabiliza por perdas indiretas causadas pelo uso ou pela impossibilidade de usar o site.',
        ],
      },
      {
        h: '6. Alterações',
        p: [
          'Podemos atualizar estes termos conforme o site muda. A data no topo indica a versão mais recente. Se a mudança for importante, avisaremos os usuários conectados no próprio site.',
          'Estes termos são regidos pelas leis do Brasil.',
        ],
      },
    ],
  },
  privacy: {
    title: 'Política de Privacidade',
    intro:
      'Esta política explica quais dados o CubeVerse coleta, por quê, onde ficam guardados e o que você pode fazer a respeito, de acordo com a Lei Geral de Proteção de Dados (LGPD).',
    sections: [
      {
        h: '1. O que coletamos',
        p: [
          'Conta: seu nome, seu e-mail e sua senha. A senha nunca é guardada como texto: nosso provedor de login guarda apenas um hash seguro dela.',
          'Dados de treino, quando você está conectado: suas sessões do timer, cada resolução (tempo, penalidade, modalidade, embaralhamento e data) e quais aulas você concluiu.',
          'Dados técnicos: como em qualquer site, os servidores que entregam as páginas registram informações básicas da requisição (como endereço IP e navegador) por segurança e para manter o serviço funcionando.',
        ],
      },
      {
        h: '2. O que fica só no seu aparelho',
        p: [
          'Seu idioma, as preferências do timer e, se você não estiver conectado, seus tempos e progresso nas aulas ficam guardados no armazenamento local do navegador. Eles não saem do seu aparelho, a menos que você entre na sua conta; nesse caso, são adicionados a ela.',
          'Não usamos cookies de publicidade ou rastreamento, nem ferramentas de análise de audiência.',
        ],
      },
      {
        h: '3. Para que usamos',
        p: [
          'Apenas para fazer o site funcionar para você: entrar na conta, manter seus tempos e progresso em todos os aparelhos, mostrar suas estatísticas e enviar os e-mails necessários (confirmação de endereço e redefinição de senha).',
          'A base legal é a execução do serviço que você pediu ao criar sua conta.',
          'Não vendemos seus dados, não os compartilhamos para publicidade e não os usamos para traçar perfis sobre você.',
        ],
      },
      {
        h: '4. Quem trata os dados para nós',
        p: [
          'Supabase: contas, login, e-mails e o banco de dados onde ficam seus tempos e seu progresso.',
          'Vercel: hospedagem do site.',
          'Google Fonts: as fontes do site são carregadas dos servidores do Google, que recebem seu endereço IP no download.',
          'Esses provedores podem guardar dados fora do Brasil, com as salvaguardas previstas em seus próprios termos.',
        ],
      },
      {
        h: '5. Por quanto tempo guardamos',
        p: [
          'Sua conta e seus dados de treino ficam guardados enquanto a conta existir. Quando você exclui a conta, eles são apagados do nosso banco de dados na hora. Cópias nos backups dos provedores desaparecem conforme esses backups expiram.',
        ],
      },
      {
        h: '6. Seus direitos',
        p: [
          'Pela LGPD, você pode pedir confirmação, acesso, correção, portabilidade ou exclusão dos seus dados, e revogar seu consentimento.',
          'Você vê seus dados no seu perfil e pode excluir sua conta e todos os seus dados sozinho, a qualquer momento, na página do perfil.',
        ],
      },
      {
        h: '7. Segurança e crianças',
        p: [
          'As conexões são criptografadas (HTTPS), cada conta só consegue ler os próprios dados e chaves administrativas nunca são enviadas ao seu navegador.',
          'Menores de 13 anos só devem criar conta com o consentimento de um responsável.',
        ],
      },
    ],
  },
}
