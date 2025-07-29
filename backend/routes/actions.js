import express from "express";
import auth from "../middleware/authMiddleware.js";
import nodemailer from "nodemailer";

const router = express.Router();

// @route   POST /api/actions/send-email
// @desc    Dispara o envio de um e-mail de TESTE usando Ethereal
// @access  Privado
router.post("/send-email", auth, async (req, res) => {
  const { to, subject, body } = req.body;

  if (!to || !subject || !body) {
    return res
      .status(400)
      .json({ msg: "Faltam informações para enviar o e-mail." });
  }

  try {
    // 1. Cria uma conta de teste descartável no Ethereal
    const testAccount = await nodemailer.createTestAccount();

    // 2. Configura o "transportador" do Nodemailer com os dados da conta de teste
    const transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user, // Usuário gerado pelo Ethereal
        pass: testAccount.pass, // Senha gerada pelo Ethereal
      },
    });

    // 3. Envia o e-mail usando o transportador de teste
    const info = await transporter.sendMail({
      from: '"AutoFlow" <autoflow-test@example.com>',
      to: to,
      subject: subject,
      text: body,
      html: `<p>${body.replace(/\n/g, "<br>")}</p>`,
    });

    console.log("Message sent: %s", info.messageId);

    // 4. Pega a URL de visualização do e-mail no Ethereal
    const previewUrl = nodemailer.getTestMessageUrl(info);
    console.log("Preview URL: %s", previewUrl);

    // 5. Retorna a URL para o frontend!
    res.status(200).json({
      message: "E-mail de teste enviado com sucesso!",
      previewUrl: previewUrl,
    });
  } catch (error) {
    console.error("Erro ao enviar e-mail de teste:", error);
    res
      .status(500)
      .json({ msg: "Erro no servidor ao tentar enviar o e-mail de teste." });
  }
});

export default router;
