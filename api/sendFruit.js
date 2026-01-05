import fetch from "node-fetch";

export default async function handler(req, res) {
  const webhookURL = process.env.DISCORD_FRUIT; // variável de ambiente

  if (!webhookURL) {
    return res.status(500).json({ error: "Webhook não configurada" });
  }

  try {
    const body = req.body; // Roblox vai enviar JSON com {fruitName, sea, jobId}
    
    const data = {
      embeds: [{
        title: "🍇 **Fruta Rara Spawnou!**",
        color: 16711680,
        fields: [
          { name: "📛 Nome", value: body.fruitName, inline: true },
          { name: "🌊 Sea", value: body.sea, inline: true },
          { name: "🆔 Job ID", value: "`" + body.jobId + "`", inline: false },
          { name: "📌 Script Teleporte", value: "```lua\n" + body.teleportScript + "```", inline: false }
        ]
      }]
    };

    await fetch(webhookURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
