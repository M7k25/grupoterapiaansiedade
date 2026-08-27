function doPost(e) {
  try {
    // Transforma os dados recebidos pelo formulário em objeto JS
    const data = JSON.parse(e.postData.contents);
    
    // DEFINA AQUI O SEU E-MAIL DO GMAIL QUE RECEBERÁ AS INSCRIÇÕES
    const recipientEmail = "SEU-GMAIL"; 
    
    // Assunto do e-mail
    const subject = "Nova Inscrição: Grupoterapia - " + (data.name || "Sem Nome");
    
    // Corpo do e-mail formatado em HTML
    const htmlBody = `
      <div style="font-family: Arial, sans-serif; color: #2b2f28; max-width: 600px; margin: 0 auto; border: 1px solid #e1ddce; border-radius: 12px; padding: 24px; background-color: #fffdf8;">
        <h2 style="color: #5c7b6b; margin-top: 0;">Nova Inscrição Recebida</h2>
        <p style="font-size: 14px; color: #5c6355;">Alguém preencheu o formulário de grupoterapia para ansiedade.</p>
        <hr style="border: none; border-top: 1px solid #e1ddce; margin: 20px 0;" />
        
        <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 180px;">Nome:</td>
            <td style="padding: 8px 0;">${data.name || "-"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Idade:</td>
            <td style="padding: 8px 0;">${data.age || "-"} anos</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">E-mail:</td>
            <td style="padding: 8px 0;"><a href="mailto:${data.email}">${data.email || "-"}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Telefone:</td>
            <td style="padding: 8px 0;">
              ${data.phone || "-"} 
              ${data.phone ? `<a href="https://wa.me/55${data.phone.replace(/\D/g, '')}" target="_blank" style="margin-left:8px; color:#5c7b6b; font-weight:bold;">(Abrir WhatsApp)</a>` : ''}
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Cidade:</td>
            <td style="padding: 8px 0;">${data.city || "-"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Como conheceu:</td>
            <td style="padding: 8px 0;">${data.referralSource || "Não informado"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Disponível à noite:</td>
            <td style="padding: 8px 0;">${data.availableAtNight ? "Sim" : "Não"}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Grupo de Ansiedade:</td>
            <td style="padding: 8px 0;">${data.wantsAnxietyGroup ? "Sim" : "Não"}</td>
          </tr>
        </table>

        <div style="margin-top: 20px; padding: 16px; background-color: #f3f1e9; border-radius: 8px;">
          <strong style="display: block; margin-bottom: 8px; color: #4a5047;">Motivo do Interesse:</strong>
          <p style="margin: 0; white-space: pre-wrap; font-size: 14px; color: #2b2f28;">${data.interestReason || "Nenhum motivo informado."}</p>
        </div>
      </div>
    `;

    // Envia o e-mail via serviço nativo do Google
    MailApp.sendEmail({
      to: recipientEmail,
      subject: subject,
      htmlBody: htmlBody
    });

    // Retorna resposta de sucesso para o formulário no seu site
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    // Retorna erro se algo der errado
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}