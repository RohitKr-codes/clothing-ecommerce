const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendOrderEmail = async (order, userEmail) => {
  const itemsHtml = order.OrderItems ? order.OrderItems.map(i => `<li>${i.name} (${i.size}) x${i.qty} - ₹${i.price}</li>`).join('') : '';
  const html = `
    <div style="font-family:sans-serif;line-height:1.4;">
      <h2>Thank you for your order!</h2>
      <p>Order ID: <strong>${order.id}</strong></p>
      <p>Date: ${new Date(order.orderDate).toLocaleString()}</p>
      <h3>Items:</h3>
      <ul>${itemsHtml}</ul>
      <h3>Total: ₹${order.totalPrice}</h3>
      <p>We will update you when your order ships. Thanks for shopping with us!</p>
    </div>
  `;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: userEmail,
    subject: `Order Confirmation - #${order.id}`,
    html
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendOrderEmail;
