export default async function handler(req, res) {
  if (req.method === "POST") {
    const { name, email, message } = req.body;

    console.log("New message:");
    console.log(name, email, message);

    return res.status(200).json({ success: true });
  }

  return res.status(405).json({ message: "Method not allowed" });
}