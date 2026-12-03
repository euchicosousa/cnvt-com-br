import { Link } from "react-router";
import { Logo } from "~/components/Logo";
import type { Route } from "./+types/privacidade";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Política de Privacidade | CNVT®" },
    {
      name: "description",
      content:
        "Como a Agência CNVT coleta, usa e protege os dados de quem fala com a gente pelo WhatsApp.",
    },
  ];
}

const sections: { title: string; content: React.ReactNode }[] = [
  {
    title: "1. Quais dados coletamos",
    content: (
      <>
        <p>
          Quando você fala com a Agência CNVT pelo WhatsApp, recebemos as
          mensagens pela API oficial do WhatsApp Business (Meta Cloud API) e
          podemos coletar:
        </p>
        <ul>
          <li>seu nome e foto de perfil, conforme aparecem no WhatsApp;</li>
          <li>seu número de telefone;</li>
          <li>
            o conteúdo das mensagens, arquivos, imagens e áudios que você nos
            envia;
          </li>
          <li>
            a data e a hora das conversas e o status das mensagens (enviada,
            entregue, lida);
          </li>
          <li>
            as informações que você mesmo passar durante o atendimento, como
            e-mail, empresa ou detalhes de um pedido.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "2. Como usamos seus dados",
    content: (
      <>
        <p>
          Usamos esses dados apenas para atender você. As conversas são
          organizadas no ZapFlow, nossa ferramenta de atendimento e automação,
          para:
        </p>
        <ul>
          <li>responder suas mensagens e dúvidas;</li>
          <li>
            dar andamento a orçamentos, propostas, pedidos e projetos;
          </li>
          <li>enviar avisos e atualizações sobre o seu atendimento;</li>
          <li>
            manter o histórico das conversas, para não precisar pedir as mesmas
            informações de novo.
          </li>
        </ul>
        <p>
          Não usamos seus dados para vender produtos de terceiros nem para
          criar perfis de publicidade.
        </p>
      </>
    ),
  },
  {
    title: "3. Compartilhamento de dados",
    content: (
      <>
        <p>
          A Agência CNVT não vende, não aluga e não compartilha seus dados
          pessoais com terceiros para fins comerciais.
        </p>
        <p>
          Seus dados passam apenas pelos serviços necessários para o
          atendimento funcionar: a Meta Platforms, responsável pelo WhatsApp e
          pela WhatsApp Business API, que transmite as mensagens, e os serviços
          de tecnologia usados para guardar o histórico de atendimento com
          segurança. Também podemos compartilhar dados quando a lei exigir ou
          por ordem de autoridade competente.
        </p>
      </>
    ),
  },
  {
    title: "4. Por quanto tempo guardamos seus dados",
    content: (
      <p>
        Guardamos seus dados enquanto houver uma relação de atendimento ou um
        projeto em andamento com você, e depois pelo tempo necessário para
        cumprir obrigações legais, contábeis ou regulatórias. Quando os dados
        deixam de ser necessários, nós os apagamos ou anonimizamos.
      </p>
    ),
  },
  {
    title: "5. Segurança",
    content: (
      <p>
        Adotamos medidas técnicas e organizacionais para proteger seus dados
        contra acesso não autorizado, perda, alteração ou vazamento. O acesso
        ao histórico de atendimento é restrito à equipe da Agência CNVT.
      </p>
    ),
  },
  {
    title: "6. Seus direitos (LGPD)",
    content: (
      <>
        <p>
          Pela Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode, a
          qualquer momento:
        </p>
        <ul>
          <li>confirmar se tratamos dados seus e ter acesso a eles;</li>
          <li>corrigir dados incompletos, inexatos ou desatualizados;</li>
          <li>
            pedir a anonimização, o bloqueio ou a exclusão de dados
            desnecessários ou tratados em desacordo com a lei;
          </li>
          <li>pedir a portabilidade dos seus dados;</li>
          <li>saber com quem compartilhamos seus dados;</li>
          <li>revogar seu consentimento;</li>
          <li>
            deixar de receber nossas mensagens, bastando nos avisar pelo
            próprio WhatsApp.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "7. Como pedir a exclusão dos seus dados",
    content: (
      <p>
        Envie um e-mail para{" "}
        <a href="mailto:agenciacnvt@gmail.com?subject=Exclus%C3%A3o%20de%20dados">
          agenciacnvt@gmail.com
        </a>{" "}
        com o assunto "Exclusão de dados" e o número de WhatsApp usado nas
        conversas, ou faça o pedido pelo próprio WhatsApp. Confirmamos a
        exclusão no prazo previsto em lei.
      </p>
    ),
  },
  {
    title: "8. Alterações nesta política",
    content: (
      <p>
        Podemos atualizar esta Política de Privacidade de tempos em tempos. A
        versão mais recente fica sempre disponível nesta página, com a data da
        última atualização.
      </p>
    ),
  },
  {
    title: "9. Contato",
    content: (
      <p>
        Agência CNVT
        <br />
        E-mail:{" "}
        <a href="mailto:agenciacnvt@gmail.com">agenciacnvt@gmail.com</a>
        <br />
        WhatsApp:{" "}
        <a href="https://wa.me/558892216886">+55 88 9221-6886</a>
      </p>
    ),
  },
];

export default function Privacidade() {
  return (
    <>
      <div className="flex flex-col grow">
        <div className="flex flex-col gap-8 p-12 border-b">
          <Link to="/">
            <Logo className="size-16 md:size-24" />
          </Link>
          <div>
            <h1 className="text-3xl md:text-6xl font-medium tracking-tight">
              POLÍTICA DE PRIVACIDADE
            </h1>
            <p className="mt-4 text-sm tracking-wide text-zinc-400">
              Última atualização: 3 de dezembro de 2026
            </p>
          </div>
          <p className="text-xl max-w-3xl tracking-wide">
            Esta política explica como a Agência CNVT coleta, usa e protege os
            dados pessoais de quem fala com a gente pelo WhatsApp.
          </p>
        </div>
        <div className="flex flex-col divide-y">
          {sections.map((section) => (
            <section
              key={section.title}
              className="md:grid md:grid-cols-2 p-12 gap-12"
            >
              <h2 className="text-xl md:text-2xl font-medium mb-6 md:mb-0">
                {section.title}
              </h2>
              <div className="flex flex-col gap-4 text-lg tracking-wide [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2 [&_a]:underline [&_a]:underline-offset-4">
                {section.content}
              </div>
            </section>
          ))}
        </div>
      </div>
      <div className="font-medium tracking-wider flex p-12 text-xs border-t justify-between">
        <div>ONDE PARCERIA VIRA RESULTADO</div>
        <div>CNVT © {new Date().getFullYear()}</div>
      </div>
    </>
  );
}
