# Ditado Clínico – Anexo de Tratamento de Dados

AQL Engineering, Lda. · AQL-DITADO-R3 · 26 de dezembro de 2026

## 1. Partes e finalidade

A clínica é a responsável pelo tratamento. A AQL Engineering, Lda. (NIPC 518518094) é a subcontratante. Este anexo complementa o contrato do AQL Fisio e o acordo de tratamento de dados em vigor entre as partes.

O Ditado Clínico ajuda o profissional a redigir a nota: transcreve um áudio curto ditado por ele, organiza o texto num rascunho SOAP e sugere referências anatómicas e exercícios mencionados. Não se destina a gravar sessões inteiras, diagnosticar ou prescrever. Nada entra no processo clínico sem revisão e confirmação do profissional. A documentação manual continua disponível.

## 2. Dados tratados

Dados do profissional e do utente: voz do profissional, transcrição, texto clínico (incluindo dados de saúde), nota confirmada e registos mínimos de utilização, sem conteúdo ditado. A AQL não vende os dados nem os usa para treinar IA.

## 3. Responsabilidades da clínica

- Definir e documentar a base jurídica, informar os utentes e avaliar a necessidade de uma avaliação de impacto (AIPD).
- Obter o consentimento específico, explícito e informado do utente para o uso de IA, que pode ser retirado a qualquer momento. A recusa não afeta os cuidados prestados.
- Garantir que o profissional não dita nomes, contactos ou outros dados desnecessários, nem grava a voz do utente ou de terceiros.

## 4. Prestadores e localização

| Prestador | Função | Localização |
| --- | --- | --- |
| Microsoft Ireland Operations Limited (Azure Speech) | Transcrição da voz | Suécia |
| Microsoft Ireland Operations Limited (Azure OpenAI) | Organização do texto | Zona de dados da UE |
| Supabase Pte. Ltd. (Singapura) | Alojamento e execução da aplicação | Dados primários em Estocolmo; execução do Ditado limitada à região de Frankfurt |

Podem existir acessos pontuais de fora da UE, por exemplo para suporte e segurança, protegidos por cláusulas contratuais-tipo ou outro mecanismo previsto no RGPD. A Microsoft pode conservar e rever excecionalmente conteúdo sinalizado pelos seus sistemas de prevenção de abusos. Os dados não são usados para treinar os modelos utilizados nesta funcionalidade.

A lista de subcontratantes da Supabase está em [https://supabase.com/legal/customer-resources/subprocessor-list](https://supabase.com/legal/customer-resources/subprocessor-list). A AQL avisa a clínica antes de mudar de prestador, e a clínica pode opor-se.

## 5. Segurança

Transmissão cifrada, acessos limitados por perfil, separação dos dados de cada clínica e registos técnicos de utilização sem conteúdo ditado. A AQL garante a confidencialidade de quem acede aos dados e impõe aos seus subcontratantes obrigações de proteção equivalentes.

## 6. Conservação

- Áudio: processamento temporário, sem arquivo da gravação. Transcrição e rascunho não confirmado: mantidos temporariamente para revisão; não integram o processo clínico até confirmação. O profissional pode cancelar ou abandonar o rascunho. Mantém-se a exceção de monitorização de abuso do fornecedor indicada acima.
- Nota confirmada: conservada no processo clínico, segundo a lei e as instruções da clínica.
- Cópias de segurança e registos técnicos Supabase Pro: retenção padrão de 7 dias, sem prejuízo de configurações adicionais e obrigações legais.

## 7. Direitos, incidentes e fim do serviço

A AQL trata os dados apenas segundo as instruções da clínica, salvo obrigação legal. Apoia a clínica nos pedidos dos titulares, nas avaliações de impacto e nas auditorias. Comunica violações de dados sem demora indevida e no máximo em 48 horas após delas ter conhecimento. No fim do serviço, devolve ou elimina os dados, conforme a clínica escolher, salvo obrigação legal de conservação.

## 8. Ativação e desativação

Um administrador autorizado aceita expressamente a versão vigente deste anexo na contratação do produto com Ditado Clínico ou, para clínicas existentes, na primeira ativação em Planos e consumos > Ditado Clínico. A aceitação fica registada por clínica, administrador, versão e data. Na mesma área pode desativar a funcionalidade ou apresentar objeções. A desativação impede novos tratamentos de IA. Alterações relevantes exigem nova aceitação. A aceitação da clínica não substitui o consentimento do utente.

Contacto para proteção de dados: geral@aqlfisio.com
