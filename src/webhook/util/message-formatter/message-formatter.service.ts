import { Injectable } from '@nestjs/common';

@Injectable()
export class MessageFormatterService {
    async message_formatter(name?:string):Promise<string>{
        const data = `Hi! ${name}👋 TrustCart එකට සාදරයෙන් පිළිගන්නවා!

අර LKR 1300/= Google Veo3 පැකේජ් එක ගැන දැනගන්න නේද මැසේජ් කළේ? මේ දවස්වල වැඩිපුරම විකිණෙන අපේ *Budget Pack* එක මේක තමයි. විස්තර ටික පහලින් බලන්නකෝ. 👇

💎 *Price:* \`\`\`LKR 1300/= (Monthly)\`\`\`
මේ ගානට ඔයාට *Google AI Features* සෙට් එකම ලැබෙනවා! 🔥

✅ *Google Veo3 Ultra Account (Monthly)*
ඔයාට ලැබෙන දේවල්:
🔹 *45,000 Credits* හම්බෙනවා (ලොකු වැඩක් කරගන්න පුළුවන්).
🔹 *Google Drive 30TB* Storage! ☁️ (Space ගැන ආයේ බයක් නෑ).
🔹 *Flow* & *Whisk* Access.
🔹 *NotebookLLM* (Research & Notes වලට සුපිරි).
🔹 *Anti Gravity* Access 🚀

🛡️ *Warranty:*
බය වෙන්න දෙයක් නෑ, *01 Month Warranty* එකක් අපි දෙනවා. මොකක් හරි වුණොත් Account එකට Account එකක් මාරු කරලා දෙනවා. ✅

❓ *Account එක හම්බෙන්න කොච්චර වෙලා යනවද?*
Payment එක කරලා ස්ලිප් එක එවපු ගමන්, *විනාඩි 2-5ක් ඇතුළත* Account එක ඔයාගේ අතේ! ⚡.

⚠️ *Limited Stock!* මේ දවස්වල ඉල්ලුම වැඩි නිසා ඉක්මනටම ගන්න එක හොඳයි.`

        return data
    }
}
