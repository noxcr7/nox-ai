/* =====================================================================
 * NOX AI — botmaster.js (ULTIMATE EDITION — 86 Complete Systems)
 * ملف واحد شامل يقفل موضوع بوتات ديسكورد وتليجرام وقواعد البيانات بالكامل:
 *   1-15  : Discord.py 2.x Advanced (Cogs, Tickets, AutoMod, Economy, Levels, Logs...)
 *   16-25 : Discord.js v14 Modern Slash Systems
 *   26-29 : Music & 24/7 Radio Bots (yt-dlp + FFmpeg + Controls + Queue)
 *   30-51 : 22 Playable Discord Chat Mini-Games (XO, Connect4, Mafia, Mines, Blackjack...)
 *   52-61 : Full All-in-One System Bot, RTL Dashboard, Anti-Nuke, Backup, Clans, Snipe, AFK
 *   62-71 : Telegram Bots (python-telegram-bot v20+)
 *   72-81 : Databases (SQLite WAL, asyncpg, Redis, SQLAlchemy, Prisma) & Backend Bridges
 *   82-86 : 24/7 Deployment, Sharding, PM2, Docker & Automated DB Backups
 *
 * 1) index.html (before app.js):
 *    <script src="botmaster.js"></script>
 *
 * 2) app.js (right above window.NOX_BUILD):
 *    if (window.NOX_BOTMASTER) {
 *      const bm = window.NOX_BOTMASTER(text);
 *      if (bm) return bm;
 *    }
 * ===================================================================== */

(function () {
  "use strict";

  const ITEMS = [
  {
    "num": 1,
    "id": "dc_py_cog_template",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: هيكل بوت احترافي (Cogs + Slash Sync + Error Handler)",
    "triggers": [
      "هيكل بوت ديسكورد",
      "discord.py template",
      "cog template",
      "اساس بوت ديسكورد بايثون"
    ],
    "code": "import asyncio\nimport os\nimport logging\nfrom pathlib import Path\nimport discord\nfrom discord.ext import commands\nfrom dotenv import load_dotenv\n\nload_dotenv()\nlogging.basicConfig(\n    level=logging.INFO,\n    format=\"%(asctime)s | %(levelname)s | %(name)s | %(message)s\",\n)\nlog = logging.getLogger(\"nox-bot\")\n\nclass NoxBot(commands.Bot):\n    def __init__(self):\n        intents = discord.Intents.default()\n        intents.message_content = True\n        intents.members = True\n        super().__init__(\n            command_prefix=\"!\",\n            intents=intents,\n            help_command=None,\n            allowed_mentions=discord.AllowedMentions(everyone=False, roles=False),\n        )\n\n    async def setup_hook(self):\n        cogs_dir = Path(\"cogs\")\n        if cogs_dir.exists():\n            for file in sorted(cogs_dir.glob(\"*.py\")):\n                if file.name.startswith(\"_\"):\n                    continue\n                ext = f\"cogs.{file.stem}\"\n                await self.load_extension(ext)\n                log.info(\"Loaded cog: %s\", ext)\n\n        guild_id = os.getenv(\"TEST_GUILD_ID\")\n        if guild_id:\n            guild = discord.Object(id=int(guild_id))\n            self.tree.copy_global_to(guild=guild)\n            synced = await self.tree.sync(guild=guild)\n            log.info(\"Synced %d guild commands to %s\", len(synced), guild_id)\n        else:\n            synced = await self.tree.sync()\n            log.info(\"Synced %d global commands\", len(synced))\n\n    async def on_ready(self):\n        log.info(\"Logged in as %s (%s) | Guilds: %d\", self.user, self.user.id, len(self.guilds))\n        await self.change_presence(\n            activity=discord.Activity(type=discord.ActivityType.watching, name=\"/help | NOX AI\")\n        )\n\n    async def on_command_error(self, ctx: commands.Context, error: commands.CommandError):\n        if isinstance(error, commands.MissingPermissions):\n            await ctx.reply(\"ما عندك الصلاحية المطلوبة لتنفيذ هذا الأمر.\", delete_after=6)\n        elif isinstance(error, commands.CommandOnCooldown):\n            await ctx.reply(f\"انتظر {error.retry_after:.1f} ثانية وحاول مرة ثانية.\", delete_after=5)\n        elif isinstance(error, commands.MissingRequiredArgument):\n            await ctx.reply(f\"ناقص معامل: `{error.param.name}`\", delete_after=6)\n        else:\n            log.exception(\"Unhandled prefix error: %s\", error)\n\nasync def main():\n    token = os.getenv(\"DISCORD_TOKEN\")\n    if not token:\n        raise RuntimeError(\"Missing DISCORD_TOKEN in .env\")\n    bot = NoxBot()\n    async with bot:\n        await bot.start(token)\n\nif __name__ == \"__main__\":\n    asyncio.run(main())"
  },
  {
    "num": 2,
    "id": "dc_py_tickets_pro",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام تذاكر كامل (Select Menu + أزرار + سجل HTML + SQLite)",
    "triggers": [
      "تيكت ديسكورد متقدم",
      "discord ticket pro",
      "نظام تذاكر مع سجل",
      "ticket transcript"
    ],
    "code": "import io\nimport sqlite3\nfrom datetime import datetime, timezone\nimport discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nDB_PATH = \"tickets.db\"\n\ndef init_ticket_db():\n    with sqlite3.connect(DB_PATH) as conn:\n        conn.execute(\"\"\"\n            CREATE TABLE IF NOT EXISTS tickets (\n                channel_id INTEGER PRIMARY KEY,\n                guild_id INTEGER NOT NULL,\n                user_id INTEGER NOT NULL,\n                category TEXT NOT NULL,\n                status TEXT DEFAULT 'open',\n                created_at TEXT NOT NULL\n            )\n        \"\"\")\n\nasync def build_html_transcript(channel: discord.TextChannel) -> discord.File:\n    rows = []\n    async for msg in channel.history(limit=500, oldest_first=True):\n        ts = msg.created_at.strftime(\"%Y-%m-%d %H:%M\")\n        author = discord.utils.escape_markdown(str(msg.author))\n        body = (msg.content or \"\").replace(\"<\", \"&lt;\").replace(\">\", \"&gt;\")\n        rows.append(\n            f\"<div class='m'><b>{author}</b> <small>{ts}</small><p>{body}</p></div>\"\n        )\n    html = (\n        \"<!DOCTYPE html><html lang='ar' dir='rtl'><meta charset='utf-8'>\"\n        \"<style>body{font-family:system-ui;background:#0f172a;color:#e2e8f0;padding:16px}\"\n        \".m{background:#1e293b;padding:10px;border-radius:8px;margin-bottom:8px}</style>\"\n        f\"<body><h2>Transcript: #{channel.name}</h2>{''.join(rows)}</body></html>\"\n    )\n    return discord.File(io.BytesIO(html.encode(\"utf-8\")), filename=f\"transcript-{channel.name}.html\")\n\nclass TicketControlView(discord.ui.View):\n    def __init__(self):\n        super().__init__(timeout=None)\n\n    @discord.ui.button(label=\"إغلاق وحفظ السجل\", style=discord.ButtonStyle.danger, custom_id=\"nox_tk_close\")\n    async def close_ticket(self, interaction: discord.Interaction, button: discord.ui.Button):\n        await interaction.response.defer(ephemeral=True)\n        transcript = await build_html_transcript(interaction.channel)\n        with sqlite3.connect(DB_PATH) as conn:\n            conn.execute(\"UPDATE tickets SET status='closed' WHERE channel_id=?\", (interaction.channel.id,))\n        log_ch = discord.utils.get(interaction.guild.text_channels, name=\"ticket-logs\")\n        if log_ch:\n            await log_ch.send(\n                f\"تم إغلاق التذكرة `#{interaction.channel.name}` بواسطة {interaction.user.mention}\",\n                file=transcript,\n            )\n        await interaction.followup.send(\"تم حفظ السجل وجاري حذف الروم...\", ephemeral=True)\n        await interaction.channel.delete(reason=f\"Ticket closed by {interaction.user}\")\n\n    @discord.ui.button(label=\"استلام التذكرة\", style=discord.ButtonStyle.success, custom_id=\"nox_tk_claim\")\n    async def claim_ticket(self, interaction: discord.Interaction, button: discord.ui.Button):\n        if not interaction.user.guild_permissions.manage_channels:\n            return await interaction.response.send_message(\"هذا الزر للإدارة فقط.\", ephemeral=True)\n        await interaction.response.send_message(f\"تم استلام التذكرة بواسطة {interaction.user.mention}.\")\n\nclass TicketCategorySelect(discord.ui.Select):\n    def __init__(self):\n        options = [\n            discord.SelectOption(label=\"دعم فني\", value=\"support\", description=\"مشكلة تقنية أو استفسار\"),\n            discord.SelectOption(label=\"شراء / طلب\", value=\"sales\", description=\"استفسار عن الطلبات أو الدفع\"),\n            discord.SelectOption(label=\"بلاغ مخالفة\", value=\"report\", description=\"إبلاغ عن عضو أو خلل\"),\n        ]\n        super().__init__(placeholder=\"اختر قسم التذكرة...\", options=options, custom_id=\"nox_tk_select\")\n\n    async def callback(self, interaction: discord.Interaction):\n        category_key = self.values[0]\n        guild = interaction.guild\n        with sqlite3.connect(DB_PATH) as conn:\n            existing = conn.execute(\n                \"SELECT channel_id FROM tickets WHERE guild_id=? AND user_id=? AND status='open'\",\n                (guild.id, interaction.user.id),\n            ).fetchone()\n        if existing and guild.get_channel(existing[0]):\n            return await interaction.response.send_message(\n                f\"عندك تذكرة مفتوحة بالفعل: <#{existing[0]}>\", ephemeral=True\n            )\n\n        overwrites = {\n            guild.default_role: discord.PermissionOverwrite(view_channel=False),\n            interaction.user: discord.PermissionOverwrite(view_channel=True, send_messages=True, attach_files=True),\n            guild.me: discord.PermissionOverwrite(view_channel=True, send_messages=True, manage_channels=True),\n        }\n        ch = await guild.create_text_channel(\n            name=f\"{category_key}-{interaction.user.name}\"[:90],\n            overwrites=overwrites,\n            reason=f\"Ticket opened by {interaction.user}\",\n        )\n        with sqlite3.connect(DB_PATH) as conn:\n            conn.execute(\n                \"INSERT INTO tickets VALUES (?, ?, ?, ?, 'open', ?)\",\n                (ch.id, guild.id, interaction.user.id, category_key, datetime.now(timezone.utc).isoformat()),\n            )\n        embed = discord.Embed(\n            title=f\"تذكرة جديدة — {category_key}\",\n            description=f\"أهلاً {interaction.user.mention}! اشرح طلبك بالتفصيل وسيرد عليك الفريق.\",\n            color=discord.Color.blue(),\n        )\n        await ch.send(embed=embed, view=TicketControlView())\n        await interaction.response.send_message(f\"تم فتح تذكرتك: {ch.mention}\", ephemeral=True)\n\nclass TicketPanelView(discord.ui.View):\n    def __init__(self):\n        super().__init__(timeout=None)\n        self.add_item(TicketCategorySelect())\n\nclass TicketsCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        init_ticket_db()\n        self.bot.add_view(TicketPanelView())\n        self.bot.add_view(TicketControlView())\n\n    @app_commands.command(name=\"ticket-panel\", description=\"إرسال لوحة فتح التذاكر\")\n    @app_commands.checks.has_permissions(administrator=True)\n    async def ticket_panel(self, interaction: discord.Interaction):\n        embed = discord.Embed(\n            title=\"مركز الدعم الفني\",\n            description=\"اختر القسم المناسب من القائمة بالأسفل لفتح تذكرة خاصة.\",\n            color=discord.Color.blurple(),\n        )\n        await interaction.channel.send(embed=embed, view=TicketPanelView())\n        await interaction.response.send_message(\"تم نشر لوحة التذاكر.\", ephemeral=True)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(TicketsCog(bot))"
  },
  {
    "num": 3,
    "id": "dc_py_mod_pro",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: إشراف متقدم (تحذيرات SQLite + Auto-Ban + Timeout + Purge)",
    "triggers": [
      "مودريشن متقدم",
      "نظام تحذيرات ديسكورد",
      "discord warn sqlite",
      "بوت اشراف متكامل"
    ],
    "code": "import sqlite3\nfrom datetime import timedelta, datetime, timezone\nimport discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nDB_PATH = \"mod.db\"\n\ndef init_mod_db():\n    with sqlite3.connect(DB_PATH) as conn:\n        conn.execute(\"\"\"\n            CREATE TABLE IF NOT EXISTS warns (\n                id INTEGER PRIMARY KEY AUTOINCREMENT,\n                guild_id INTEGER NOT NULL,\n                user_id INTEGER NOT NULL,\n                mod_id INTEGER NOT NULL,\n                reason TEXT NOT NULL,\n                created_at TEXT NOT NULL\n            )\n        \"\"\")\n\nclass ModCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        init_mod_db()\n\n    @app_commands.command(name=\"warn\", description=\"إعطاء تحذير لعضو (3 تحذيرات = Timeout تلقائي)\")\n    @app_commands.checks.has_permissions(moderate_members=True)\n    async def warn(self, interaction: discord.Interaction, member: discord.Member, reason: str = \"مخالفة القوانين\"):\n        if member.top_role >= interaction.user.top_role and interaction.user != interaction.guild.owner:\n            return await interaction.response.send_message(\"ما تقدر تحذر عضو رتبته أعلى أو مساوية إلك.\", ephemeral=True)\n        with sqlite3.connect(DB_PATH) as conn:\n            conn.execute(\n                \"INSERT INTO warns (guild_id, user_id, mod_id, reason, created_at) VALUES (?, ?, ?, ?, ?)\",\n                (interaction.guild.id, member.id, interaction.user.id, reason, datetime.now(timezone.utc).isoformat()),\n            )\n            count = conn.execute(\n                \"SELECT COUNT(*) FROM warns WHERE guild_id=? AND user_id=?\",\n                (interaction.guild.id, member.id),\n            ).fetchone()[0]\n\n        note = \"\"\n        if count >= 3 and count < 5:\n            await member.timeout(timedelta(hours=1), reason=\"وصل 3 تحذيرات\")\n            note = \"\\n⚠️ تم تطبيق Timeout لمدة ساعة تلقائياً.\"\n        elif count >= 5:\n            await member.ban(reason=\"وصل 5 تحذيرات\")\n            note = \"\\n🔨 تم حظر العضو تلقائياً لوصوله 5 تحذيرات.\"\n\n        await interaction.response.send_message(\n            f\"تم تحذير {member.mention} | التحذير رقم **#{count}**\\nالسبب: {reason}{note}\"\n        )\n\n    @app_commands.command(name=\"warnings\", description=\"عرض سجل تحذيرات عضو\")\n    @app_commands.checks.has_permissions(moderate_members=True)\n    async def warnings(self, interaction: discord.Interaction, member: discord.Member):\n        with sqlite3.connect(DB_PATH) as conn:\n            rows = conn.execute(\n                \"SELECT id, reason, mod_id, created_at FROM warns WHERE guild_id=? AND user_id=? ORDER BY id DESC LIMIT 10\",\n                (interaction.guild.id, member.id),\n            ).fetchall()\n        if not rows:\n            return await interaction.response.send_message(f\"{member.mention} ما عنده أي تحذيرات.\", ephemeral=True)\n        lines = [f\"`#{r[0]}` — {r[1]} (بواسطة <@{r[2]}>)\" for r in rows]\n        embed = discord.Embed(title=f\"تحذيرات {member.display_name}\", description=\"\\n\".join(lines), color=discord.Color.orange())\n        await interaction.response.send_message(embed=embed)\n\n    @app_commands.command(name=\"clearwarn\", description=\"مسح جميع تحذيرات عضو\")\n    @app_commands.checks.has_permissions(administrator=True)\n    async def clearwarn(self, interaction: discord.Interaction, member: discord.Member):\n        with sqlite3.connect(DB_PATH) as conn:\n            cur = conn.execute(\"DELETE FROM warns WHERE guild_id=? AND user_id=?\", (interaction.guild.id, member.id))\n        await interaction.response.send_message(f\"تم مسح {cur.rowcount} تحذير من سجل {member.mention}.\")\n\n    @app_commands.command(name=\"timeout\", description=\"كتم مؤقت لعضو بالدقائق\")\n    @app_commands.checks.has_permissions(moderate_members=True)\n    async def timeout(self, interaction: discord.Interaction, member: discord.Member, minutes: int, reason: str = \"بدون سبب\"):\n        await member.timeout(timedelta(minutes=max(1, min(minutes, 40320))), reason=reason)\n        await interaction.response.send_message(f\"تم كتم {member.mention} لمدة {minutes} دقيقة | {reason}\")\n\n    @app_commands.command(name=\"purge\", description=\"حذف عدد من الرسائل\")\n    @app_commands.checks.has_permissions(manage_messages=True)\n    async def purge(self, interaction: discord.Interaction, amount: app_commands.Range[int, 1, 100]):\n        await interaction.response.defer(ephemeral=True)\n        deleted = await interaction.channel.purge(limit=amount)\n        await interaction.followup.send(f\"تم حذف {len(deleted)} رسالة.\", ephemeral=True)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(ModCog(bot))"
  },
  {
    "num": 4,
    "id": "dc_py_automod",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام AutoMod (مانع سبام + روابط + كلمات ممنوعة + Raid)",
    "triggers": [
      "حمايه ديسكورد",
      "automod discord.py",
      "مانع سبام ديسكورد",
      "anti raid discord"
    ],
    "code": "import re\nimport time\nfrom collections import defaultdict, deque\nfrom datetime import timedelta\nimport discord\nfrom discord.ext import commands\n\nBAD_WORDS = {\"سب1\", \"سب2\", \"scam\", \"free nitro\"}\nINVITE_RE = re.compile(r\"(discord\\.gg/|discord\\.com/invite/)\", re.I)\nURL_RE = re.compile(r\"https?://\\S+\", re.I)\n\nclass AutoModCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.msg_times: dict[int, deque] = defaultdict(lambda: deque(maxlen=6))\n        self.join_times: dict[int, deque] = defaultdict(lambda: deque(maxlen=10))\n\n    @commands.Cog.listener()\n    async def on_member_join(self, member: discord.Member):\n        dq = self.join_times[member.guild.id]\n        now = time.monotonic()\n        dq.append(now)\n        if len(dq) == 10 and (now - dq[0]) < 15:\n            log_ch = discord.utils.get(member.guild.text_channels, name=\"mod-logs\")\n            if log_ch:\n                await log_ch.send(\"🚨 **تنبيه Raid محتمل:** 10 أعضاء انضموا خلال أقل من 15 ثانية!\")\n\n    @commands.Cog.listener()\n    async def on_message(self, message: discord.Message):\n        if message.author.bot or not message.guild:\n            return\n        if message.author.guild_permissions.manage_messages:\n            return\n\n        content = message.content.lower()\n        # 1) Anti-Invite / Anti-Link\n        if INVITE_RE.search(content):\n            await message.delete()\n            await message.channel.send(f\"{message.author.mention} يمنع نشر روابط الدعوة.\", delete_after=5)\n            return\n\n        # 2) Bad words\n        if any(w in content for w in BAD_WORDS):\n            await message.delete()\n            await message.channel.send(f\"{message.author.mention} رسالتك تحتوي كلمات مخالفة.\", delete_after=5)\n            return\n\n        # 3) Anti-Spam (5 messages in 4 seconds)\n        dq = self.msg_times[message.author.id]\n        now = time.monotonic()\n        dq.append(now)\n        if len(dq) >= 5 and (now - dq[0]) < 4.0:\n            dq.clear()\n            try:\n                await message.author.timeout(timedelta(minutes=5), reason=\"AutoMod: Spam\")\n            except discord.Forbidden:\n                pass\n            await message.channel.send(f\"تم كتم {message.author.mention} 5 دقائق بسبب السبام.\", delete_after=6)\n\n        # 4) Excessive CAPS\n        letters = [c for c in message.content if c.isalpha()]\n        if len(letters) >= 12 and sum(1 for c in letters if c.isupper()) / len(letters) > 0.8:\n            await message.delete()\n            await message.channel.send(f\"{message.author.mention} خفف من الحروف الكبيرة.\", delete_after=4)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(AutoModCog(bot))"
  },
  {
    "num": 5,
    "id": "dc_py_economy",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام اقتصاد كامل مع SQLite (رصيد + يومي + تحويل + متجر + ترتيب)",
    "triggers": [
      "اقتصاد ديسكورد",
      "discord economy sqlite",
      "عملات ديسكورد",
      "متجر ديسكورد"
    ],
    "code": "import random\nimport sqlite3\nimport time\nimport discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nDB_PATH = \"economy.db\"\n\ndef init_eco_db():\n    with sqlite3.connect(DB_PATH) as conn:\n        conn.execute(\"\"\"\n            CREATE TABLE IF NOT EXISTS wallets (\n                guild_id INTEGER,\n                user_id INTEGER,\n                balance INTEGER DEFAULT 0,\n                last_daily INTEGER DEFAULT 0,\n                PRIMARY KEY (guild_id, user_id)\n            )\n        \"\"\")\n\ndef get_bal(guild_id: int, user_id: int) -> tuple[int, int]:\n    with sqlite3.connect(DB_PATH) as conn:\n        row = conn.execute(\n            \"SELECT balance, last_daily FROM wallets WHERE guild_id=? AND user_id=?\",\n            (guild_id, user_id),\n        ).fetchone()\n        if not row:\n            conn.execute(\"INSERT INTO wallets (guild_id, user_id, balance, last_daily) VALUES (?, ?, 0, 0)\", (guild_id, user_id))\n            return 0, 0\n        return row[0], row[1]\n\ndef add_bal(guild_id: int, user_id: int, delta: int):\n    get_bal(guild_id, user_id)\n    with sqlite3.connect(DB_PATH) as conn:\n        conn.execute(\n            \"UPDATE wallets SET balance = MAX(0, balance + ?) WHERE guild_id=? AND user_id=?\",\n            (delta, guild_id, user_id),\n        )\n\nclass EconomyCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        init_eco_db()\n\n    @app_commands.command(name=\"balance\", description=\"عرض رصيدك أو رصيد عضو\")\n    async def balance(self, interaction: discord.Interaction, member: discord.Member | None = None):\n        target = member or interaction.user\n        bal, _ = get_bal(interaction.guild.id, target.id)\n        await interaction.response.send_message(f\"رصيد {target.mention}: **{bal:,}** عملة.\")\n\n    @app_commands.command(name=\"daily\", description=\"استلام المكافأة اليومية\")\n    async def daily(self, interaction: discord.Interaction):\n        bal, last_ts = get_bal(interaction.guild.id, interaction.user.id)\n        now = int(time.time())\n        wait = 86400 - (now - last_ts)\n        if wait > 0:\n            hrs, mins = divmod(wait // 60, 60)\n            return await interaction.response.send_message(f\"ارجع بعد **{hrs}س و {mins}د** للمكافأة الجاية.\", ephemeral=True)\n        reward = random.randint(250, 600)\n        with sqlite3.connect(DB_PATH) as conn:\n            conn.execute(\n                \"UPDATE wallets SET balance = balance + ?, last_daily = ? WHERE guild_id=? AND user_id=?\",\n                (reward, now, interaction.guild.id, interaction.user.id),\n            )\n        await interaction.response.send_message(f\"مبروك! استلمت **{reward}** عملة. رصيدك الآن: **{bal + reward:,}**\")\n\n    @app_commands.command(name=\"pay\", description=\"تحويل عملات لعضو آخر\")\n    async def pay(self, interaction: discord.Interaction, member: discord.Member, amount: app_commands.Range[int, 1, 1_000_000]):\n        if member.id == interaction.user.id or member.bot:\n            return await interaction.response.send_message(\"ما تقدر تحول لنفسك أو لبوت.\", ephemeral=True)\n        sender_bal, _ = get_bal(interaction.guild.id, interaction.user.id)\n        if sender_bal < amount:\n            return await interaction.response.send_message(\"رصيدك غير كافي.\", ephemeral=True)\n        add_bal(interaction.guild.id, interaction.user.id, -amount)\n        add_bal(interaction.guild.id, member.id, amount)\n        await interaction.response.send_message(f\"تم تحويل **{amount:,}** عملة إلى {member.mention}.\")\n\n    @app_commands.command(name=\"top\", description=\"أغنى 10 أعضاء في السيرفر\")\n    async def top(self, interaction: discord.Interaction):\n        with sqlite3.connect(DB_PATH) as conn:\n            rows = conn.execute(\n                \"SELECT user_id, balance FROM wallets WHERE guild_id=? ORDER BY balance DESC LIMIT 10\",\n                (interaction.guild.id,),\n            ).fetchall()\n        if not rows:\n            return await interaction.response.send_message(\"لا توجد بيانات بعد.\")\n        desc = \"\\n\".join(f\"**{i}.** <@{uid}> — `{bal:,}` عملة\" for i, (uid, bal) in enumerate(rows, 1))\n        await interaction.response.send_message(embed=discord.Embed(title=\"قائمة الأغنياء\", description=desc, color=discord.Color.gold()))\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(EconomyCog(bot))"
  },
  {
    "num": 6,
    "id": "dc_py_levels",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام XP ولفل كامل مع SQLite ورتب تلقائية",
    "triggers": [
      "نظام لفل ديسكورد",
      "discord xp leveling",
      "رتب تفاعل ديسكورد"
    ],
    "code": "import random\nimport sqlite3\nimport time\nimport discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nDB_PATH = \"levels.db\"\nLEVEL_ROLES = {5: \"Active\", 10: \"Pro\", 20: \"Legend\"}\n\ndef init_lvl_db():\n    with sqlite3.connect(DB_PATH) as conn:\n        conn.execute(\"\"\"\n            CREATE TABLE IF NOT EXISTS xp (\n                guild_id INTEGER,\n                user_id INTEGER,\n                points INTEGER DEFAULT 0,\n                level INTEGER DEFAULT 0,\n                PRIMARY KEY (guild_id, user_id)\n            )\n        \"\"\")\n\ndef xp_for_level(level: int) -> int:\n    return (level + 1) * 150\n\nclass LevelsCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.cooldowns: dict[tuple[int, int], float] = {}\n        init_lvl_db()\n\n    @commands.Cog.listener()\n    async def on_message(self, message: discord.Message):\n        if message.author.bot or not message.guild:\n            return\n        key = (message.guild.id, message.author.id)\n        now = time.monotonic()\n        if now - self.cooldowns.get(key, 0) < 45:\n            return\n        self.cooldowns[key] = now\n\n        gain = random.randint(15, 30)\n        with sqlite3.connect(DB_PATH) as conn:\n            row = conn.execute(\"SELECT points, level FROM xp WHERE guild_id=? AND user_id=?\", key).fetchone()\n            pts, lvl = row if row else (0, 0)\n            pts += gain\n            new_lvl = lvl\n            while pts >= xp_for_level(new_lvl):\n                pts -= xp_for_level(new_lvl)\n                new_lvl += 1\n            conn.execute(\n                \"INSERT INTO xp VALUES (?, ?, ?, ?) ON CONFLICT(guild_id, user_id) DO UPDATE SET points=excluded.points, level=excluded.level\",\n                (key[0], key[1], pts, new_lvl),\n            )\n\n        if new_lvl > lvl:\n            await message.channel.send(f\"🎉 مبروك {message.author.mention}! وصلت للمستوى **{new_lvl}**!\")\n            role_name = LEVEL_ROLES.get(new_lvl)\n            if role_name:\n                role = discord.utils.get(message.guild.roles, name=role_name)\n                if role:\n                    await message.author.add_roles(role, reason=f\"Reached level {new_lvl}\")\n\n    @app_commands.command(name=\"rank\", description=\"عرض مستواك ونقاط XP\")\n    async def rank(self, interaction: discord.Interaction, member: discord.Member | None = None):\n        target = member or interaction.user\n        with sqlite3.connect(DB_PATH) as conn:\n            row = conn.execute(\"SELECT points, level FROM xp WHERE guild_id=? AND user_id=?\", (interaction.guild.id, target.id)).fetchone()\n        pts, lvl = row if row else (0, 0)\n        need = xp_for_level(lvl)\n        filled = int((pts / need) * 10)\n        bar = \"🟩\" * filled + \"⬛\" * (10 - filled)\n        embed = discord.Embed(title=f\"رتبة {target.display_name}\", color=discord.Color.teal())\n        embed.add_field(name=\"المستوى\", value=str(lvl))\n        embed.add_field(name=\"النقاط\", value=f\"{pts} / {need}\")\n        embed.add_field(name=\"التقدم\", value=bar, inline=False)\n        await interaction.response.send_message(embed=embed)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(LevelsCog(bot))"
  },
  {
    "num": 7,
    "id": "dc_py_giveaway",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام Giveaway بأزرار واختيار فائزين و Reroll",
    "triggers": [
      "قيف اواي ديسكورد",
      "discord giveaway bot",
      "مسابقه ديسكورد"
    ],
    "code": "import asyncio\nimport random\nimport discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nclass GiveawayView(discord.ui.View):\n    def __init__(self):\n        super().__init__(timeout=None)\n        self.entries: set[int] = set()\n\n    @discord.ui.button(label=\"اشترك 🎉 (0)\", style=discord.ButtonStyle.success, custom_id=\"nox_gw_join\")\n    async def join(self, interaction: discord.Interaction, button: discord.ui.Button):\n        uid = interaction.user.id\n        if uid in self.entries:\n            self.entries.remove(uid)\n            msg = \"تم إلغاء اشتراكك من السحب.\"\n        else:\n            self.entries.add(uid)\n            msg = \"تم تسجيلك في السحب بنجاح!\"\n        button.label = f\"اشترك 🎉 ({len(self.entries)})\"\n        await interaction.response.edit_message(view=self)\n        await interaction.followup.send(msg, ephemeral=True)\n\nclass GiveawayCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.last_entries: dict[int, list[int]] = {}\n\n    @app_commands.command(name=\"giveaway\", description=\"بدء سحب Giveaway\")\n    @app_commands.checks.has_permissions(manage_guild=True)\n    async def giveaway(self, interaction: discord.Interaction, prize: str, minutes: app_commands.Range[int, 1, 10080], winners: app_commands.Range[int, 1, 10] = 1):\n        view = GiveawayView()\n        embed = discord.Embed(\n            title=\"🎉 سحب جديد!\",\n            description=f\"**الجائزة:** {prize}\\n**عدد الفائزين:** {winners}\\n**المدة:** {minutes} دقيقة\\nاضغط الزر بالأسفل للاشتراك.\",\n            color=discord.Color.magenta(),\n        )\n        await interaction.response.send_message(\"تم إنشاء السحب!\", ephemeral=True)\n        msg = await interaction.channel.send(embed=embed, view=view)\n\n        await asyncio.sleep(minutes * 60)\n        view.children[0].disabled = True\n        pool = list(view.entries)\n        self.last_entries[msg.id] = pool\n        if not pool:\n            await msg.edit(content=\"انتهى السحب — لا يوجد مشاركون.\", view=view)\n            return\n        picked = random.sample(pool, min(winners, len(pool)))\n        mentions = \", \".join(f\"<@{u}>\" for u in picked)\n        await msg.edit(view=view)\n        await msg.reply(f\"🏆 مبروك {mentions}! فزتم بـ **{prize}**!\")\n\n    @app_commands.command(name=\"reroll\", description=\"إعادة سحب فائز من آخر مسابقة\")\n    @app_commands.checks.has_permissions(manage_guild=True)\n    async def reroll(self, interaction: discord.Interaction, message_id: str):\n        pool = self.last_entries.get(int(message_id), [])\n        if not pool:\n            return await interaction.response.send_message(\"لم أجد مشاركين لهذا السحب.\", ephemeral=True)\n        winner = random.choice(pool)\n        await interaction.response.send_message(f\"🎉 الفائز الجديد: <@{winner}>!\")\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(GiveawayCog(bot))"
  },
  {
    "num": 8,
    "id": "dc_py_welcome",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام ترحيب + رتبة تلقائية + زر تفعيل الأعضاء",
    "triggers": [
      "ترحيب ديسكورد",
      "تفعيل عضو ديسكورد",
      "auto role discord.py"
    ],
    "code": "import discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nWELCOME_CHANNEL_NAME = \"welcome\"\nAUTO_ROLE_NAME = \"Member\"\nVERIFIED_ROLE_NAME = \"Verified\"\n\nclass VerifyView(discord.ui.View):\n    def __init__(self):\n        super().__init__(timeout=None)\n\n    @discord.ui.button(label=\"تفعيل حسابي ✅\", style=discord.ButtonStyle.success, custom_id=\"nox_verify_btn\")\n    async def verify(self, interaction: discord.Interaction, button: discord.ui.Button):\n        role = discord.utils.get(interaction.guild.roles, name=VERIFIED_ROLE_NAME)\n        if not role:\n            return await interaction.response.send_message(f\"رتبة `{VERIFIED_ROLE_NAME}` غير موجودة.\", ephemeral=True)\n        if role in interaction.user.roles:\n            return await interaction.response.send_message(\"حسابك مفعل بالفعل.\", ephemeral=True)\n        await interaction.user.add_roles(role, reason=\"Self-verification button\")\n        await interaction.response.send_message(\"تم تفعيل حسابك بنجاح!\", ephemeral=True)\n\nclass WelcomeCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.bot.add_view(VerifyView())\n\n    @commands.Cog.listener()\n    async def on_member_join(self, member: discord.Member):\n        role = discord.utils.get(member.guild.roles, name=AUTO_ROLE_NAME)\n        if role:\n            try:\n                await member.add_roles(role, reason=\"Auto role\")\n            except discord.Forbidden:\n                pass\n        ch = discord.utils.get(member.guild.text_channels, name=WELCOME_CHANNEL_NAME)\n        if ch:\n            embed = discord.Embed(\n                title=\"أهلاً بك في السيرفر!\",\n                description=f\"منور {member.mention}!\\nعدد الأعضاء الآن: **{member.guild.member_count}**\",\n                color=discord.Color.green(),\n            )\n            embed.set_thumbnail(url=member.display_avatar.url)\n            await ch.send(embed=embed)\n\n    @app_commands.command(name=\"verify-panel\", description=\"إرسال لوحة زر التفعيل\")\n    @app_commands.checks.has_permissions(administrator=True)\n    async def verify_panel(self, interaction: discord.Interaction):\n        embed = discord.Embed(title=\"التفعيل\", description=\"اضغط الزر بالأسفل للحصول على صلاحية الدخول للسيرفر.\", color=discord.Color.green())\n        await interaction.channel.send(embed=embed, view=VerifyView())\n        await interaction.response.send_message(\"تم الإرسال.\", ephemeral=True)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(WelcomeCog(bot))"
  },
  {
    "num": 9,
    "id": "dc_py_reaction_roles",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: لوحة اختيار الرتب الذاتية (Dropdown Select Menu)",
    "triggers": [
      "رتب ذاتيه ديسكورد",
      "reaction roles dropdown",
      "قايمه رتب"
    ],
    "code": "import discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nROLE_OPTIONS = [\n    (\"Developer\", \"رتبة المبرمجين\", \"💻\"),\n    (\"Gamer\", \"رتبة اللاعبين\", \"🎮\"),\n    (\"Designer\", \"رتبة المصممين\", \"🎨\"),\n]\n\nclass RoleSelect(discord.ui.Select):\n    def __init__(self):\n        options = [discord.SelectOption(label=n, description=d, emoji=e, value=n) for n, d, e in ROLE_OPTIONS]\n        super().__init__(\n            placeholder=\"اختر رتبك...\",\n            min_values=0,\n            max_values=len(options),\n            options=options,\n            custom_id=\"nox_role_select\",\n        )\n\n    async def callback(self, interaction: discord.Interaction):\n        chosen = set(self.values)\n        added, removed = [], []\n        for role_name, _, _ in ROLE_OPTIONS:\n            role = discord.utils.get(interaction.guild.roles, name=role_name)\n            if not role:\n                continue\n            if role_name in chosen and role not in interaction.user.roles:\n                await interaction.user.add_roles(role)\n                added.append(role.name)\n            elif role_name not in chosen and role in interaction.user.roles:\n                await interaction.user.remove_roles(role)\n                removed.append(role.name)\n        await interaction.response.send_message(\n            f\"تم التحديث! مضاف: `{added or 'لا يوجد'}` | محذوف: `{removed or 'لا يوجد'}`\", ephemeral=True\n        )\n\nclass RoleMenuView(discord.ui.View):\n    def __init__(self):\n        super().__init__(timeout=None)\n        self.add_item(RoleSelect())\n\nclass SelfRolesCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.bot.add_view(RoleMenuView())\n\n    @app_commands.command(name=\"role-panel\", description=\"إرسال قائمة الرتب الذاتية\")\n    @app_commands.checks.has_permissions(administrator=True)\n    async def role_panel(self, interaction: discord.Interaction):\n        await interaction.channel.send(\"اختر الرتب التي تناسب اهتماماتك:\", view=RoleMenuView())\n        await interaction.response.send_message(\"تم النشر.\", ephemeral=True)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(SelfRolesCog(bot))"
  },
  {
    "num": 10,
    "id": "dc_py_suggest",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام اقتراحات مع Modal وأزرار تصويت وموافقة/رفض",
    "triggers": [
      "اقتراحات ديسكورد",
      "discord suggestions modal",
      "نظام اقتراحات"
    ],
    "code": "import discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nclass VoteView(discord.ui.View):\n    def __init__(self):\n        super().__init__(timeout=None)\n        self.up: set[int] = set()\n        self.down: set[int] = set()\n\n    @discord.ui.button(label=\"👍 0\", style=discord.ButtonStyle.success, custom_id=\"nox_sug_up\")\n    async def upvote(self, interaction: discord.Interaction, button: discord.ui.Button):\n        uid = interaction.user.id\n        self.down.discard(uid)\n        self.up.symmetric_difference_update({uid})\n        self.children[0].label = f\"👍 {len(self.up)}\"\n        self.children[1].label = f\"👎 {len(self.down)}\"\n        await interaction.response.edit_message(view=self)\n\n    @discord.ui.button(label=\"👎 0\", style=discord.ButtonStyle.danger, custom_id=\"nox_sug_down\")\n    async def downvote(self, interaction: discord.Interaction, button: discord.ui.Button):\n        uid = interaction.user.id\n        self.up.discard(uid)\n        self.down.symmetric_difference_update({uid})\n        self.children[0].label = f\"👍 {len(self.up)}\"\n        self.children[1].label = f\"👎 {len(self.down)}\"\n        await interaction.response.edit_message(view=self)\n\nclass SuggestModal(discord.ui.Modal, title=\"إرسال اقتراح جديد\"):\n    idea = discord.ui.TextInput(label=\"فكرتك أو اقتراحك\", style=discord.TextStyle.paragraph, max_length=1000)\n\n    async def on_submit(self, interaction: discord.Interaction):\n        ch = discord.utils.get(interaction.guild.text_channels, name=\"suggestions\") or interaction.channel\n        embed = discord.Embed(title=\"💡 اقتراح جديد\", description=str(self.idea), color=discord.Color.yellow())\n        embed.set_author(name=str(interaction.user), icon_url=interaction.user.display_avatar.url)\n        await ch.send(embed=embed, view=VoteView())\n        await interaction.response.send_message(f\"تم إرسال اقتراحك إلى {ch.mention}!\", ephemeral=True)\n\nclass SuggestCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n\n    @app_commands.command(name=\"suggest\", description=\"فتح نافذة إرسال اقتراح\")\n    async def suggest(self, interaction: discord.Interaction):\n        await interaction.response.send_modal(SuggestModal())\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(SuggestCog(bot))"
  },
  {
    "num": 11,
    "id": "dc_py_tempvoice",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: رومات صوتية مؤقتة (Join-to-Create) + حذف تلقائي",
    "triggers": [
      "روم صوتي موقت",
      "join to create discord",
      "temp voice discord.py"
    ],
    "code": "import discord\nfrom discord.ext import commands\n\nHUB_CHANNEL_NAME = \"➕ Create Voice\"\n\nclass TempVoiceCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.temp_channels: set[int] = set()\n\n    @commands.Cog.listener()\n    async def on_voice_state_update(self, member: discord.Member, before: discord.VoiceState, after: discord.VoiceState):\n        # Create personal room when joining Hub\n        if after.channel and after.channel.name == HUB_CHANNEL_NAME:\n            overwrites = {\n                member: discord.PermissionOverwrite(manage_channels=True, move_members=True, connect=True),\n            }\n            new_ch = await member.guild.create_voice_channel(\n                name=f\"🎧 {member.display_name}\",\n                category=after.channel.category,\n                overwrites=overwrites,\n                user_limit=5,\n            )\n            self.temp_channels.add(new_ch.id)\n            await member.move_to(new_ch)\n\n        # Delete temp room when empty\n        if before.channel and before.channel.id in self.temp_channels and len(before.channel.members) == 0:\n            self.temp_channels.discard(before.channel.id)\n            try:\n                await before.channel.delete(reason=\"Temp voice channel empty\")\n            except discord.NotFound:\n                pass\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(TempVoiceCog(bot))"
  },
  {
    "num": 12,
    "id": "dc_py_logs",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام سجلات شامل (حذف/تعديل رسائل + دخول/خروج)",
    "triggers": [
      "سجلات ديسكورد",
      "audit log discord.py",
      "لوق حذف رسايل"
    ],
    "code": "import discord\nfrom discord.ext import commands\n\nLOG_CHANNEL_NAME = \"server-logs\"\n\nclass LogsCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n\n    def _log_ch(self, guild: discord.Guild):\n        return discord.utils.get(guild.text_channels, name=LOG_CHANNEL_NAME)\n\n    @commands.Cog.listener()\n    async def on_message_delete(self, message: discord.Message):\n        if message.author.bot or not message.guild:\n            return\n        ch = self._log_ch(message.guild)\n        if not ch:\n            return\n        embed = discord.Embed(title=\"🗑️ رسالة محذوفة\", color=discord.Color.red())\n        embed.add_field(name=\"العضو\", value=message.author.mention)\n        embed.add_field(name=\"الروم\", value=message.channel.mention)\n        embed.add_field(name=\"المحتوى\", value=(message.content or \"[مرفق]\")[:1000], inline=False)\n        await ch.send(embed=embed)\n\n    @commands.Cog.listener()\n    async def on_message_edit(self, before: discord.Message, after: discord.Message):\n        if before.author.bot or not before.guild or before.content == after.content:\n            return\n        ch = self._log_ch(before.guild)\n        if not ch:\n            return\n        embed = discord.Embed(title=\"✏️ رسالة معدلة\", color=discord.Color.orange())\n        embed.add_field(name=\"قبل\", value=(before.content or \"-\")[:500], inline=False)\n        embed.add_field(name=\"بعد\", value=(after.content or \"-\")[:500], inline=False)\n        await ch.send(embed=embed)\n\n    @commands.Cog.listener()\n    async def on_member_remove(self, member: discord.Member):\n        ch = self._log_ch(member.guild)\n        if ch:\n            await ch.send(f\"👋 غادر **{member}** (`{member.id}`) السيرفر.\")\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(LogsCog(bot))"
  },
  {
    "num": 13,
    "id": "dc_py_embed_builder",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: صانع Embed تفاعلي عبر نافذة Modal",
    "triggers": [
      "انشاء ايمبد ديسكورد",
      "embed builder modal",
      "امر embed"
    ],
    "code": "import discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nclass EmbedModal(discord.ui.Modal, title=\"إنشاء رسالة Embed\"):\n    heading = discord.ui.TextInput(label=\"العنوان\", max_length=256)\n    body = discord.ui.TextInput(label=\"النص\", style=discord.TextStyle.paragraph, max_length=2000)\n    hex_color = discord.ui.TextInput(label=\"اللون (مثال: #3b82f6)\", required=False, default=\"#3b82f6\")\n    footer = discord.ui.TextInput(label=\"التذييل (اختياري)\", required=False, max_length=100)\n\n    def __init__(self, target: discord.TextChannel):\n        super().__init__()\n        self.target = target\n\n    async def on_submit(self, interaction: discord.Interaction):\n        raw = (self.hex_color.value or \"#3b82f6\").lstrip(\"#\")\n        try:\n            color = discord.Color(int(raw, 16))\n        except ValueError:\n            color = discord.Color.blue()\n        embed = discord.Embed(title=str(self.heading), description=str(self.body), color=color)\n        if self.footer.value:\n            embed.set_footer(text=str(self.footer.value))\n        await self.target.send(embed=embed)\n        await interaction.response.send_message(f\"تم إرسال الـ Embed إلى {self.target.mention}.\", ephemeral=True)\n\nclass EmbedCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n\n    @app_commands.command(name=\"embed\", description=\"إنشاء وإرسال Embed احترافي\")\n    @app_commands.checks.has_permissions(manage_messages=True)\n    async def embed(self, interaction: discord.Interaction, channel: discord.TextChannel | None = None):\n        await interaction.response.send_modal(EmbedModal(channel or interaction.channel))\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(EmbedCog(bot))"
  },
  {
    "num": 14,
    "id": "dc_py_polls",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام تصويت متعدد الخيارات مع أشرطة نسب حية",
    "triggers": [
      "تصويت ديسكورد",
      "discord poll bars",
      "استفتاء ديسكورد"
    ],
    "code": "import discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nclass PollView(discord.ui.View):\n    def __init__(self, question: str, options: list[str]):\n        super().__init__(timeout=None)\n        self.question = question\n        self.options = options\n        self.votes: dict[int, int] = {}\n        for idx, opt in enumerate(options):\n            btn = discord.ui.Button(label=opt[:40], style=discord.ButtonStyle.primary, custom_id=f\"poll_{idx}\")\n            btn.callback = self._make_cb(idx)\n            self.add_item(btn)\n\n    def _make_cb(self, idx: int):\n        async def cb(interaction: discord.Interaction):\n            self.votes[interaction.user.id] = idx\n            await interaction.response.edit_message(embed=self.render_embed(), view=self)\n        return cb\n\n    def render_embed(self) -> discord.Embed:\n        total = max(1, len(self.votes))\n        lines = []\n        for idx, opt in enumerate(self.options):\n            cnt = sum(1 for v in self.votes.values() if v == idx)\n            pct = int(cnt / total * 100) if self.votes else 0\n            bar = \"🟦\" * (pct // 10) + \"⬜\" * (10 - pct // 10)\n            lines.append(f\"**{opt}**\\n{bar} {pct}% ({cnt})\")\n        embed = discord.Embed(title=f\"📊 {self.question}\", description=\"\\n\\n\".join(lines), color=discord.Color.blue())\n        embed.set_footer(text=f\"إجمالي الأصوات: {len(self.votes)}\")\n        return embed\n\nclass PollCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n\n    @app_commands.command(name=\"poll\", description=\"إنشاء تصويت (افصل الخيارات بفاصلة |)\")\n    async def poll(self, interaction: discord.Interaction, question: str, options: str):\n        opts = [o.strip() for o in options.split(\"|\") if o.strip()][:5]\n        if len(opts) < 2:\n            return await interaction.response.send_message(\"اكتب خيارين على الأقل مفصولين بـ `|`.\", ephemeral=True)\n        view = PollView(question, opts)\n        await interaction.response.send_message(embed=view.render_embed(), view=view)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(PollCog(bot))"
  },
  {
    "num": 15,
    "id": "dc_py_stats_vc",
    "cat": "dc_py",
    "catLabel": "أنظمة وبوتات Discord.py 2.x المتقدمة (15)",
    "lang": "python",
    "title": "Discord.py 2.x: رومات صوتية تعرض عداد الأعضاء والبوتات تلقائياً",
    "triggers": [
      "احصاييات سيرفر ديسكورد",
      "server stats voice channels",
      "عداد اعضاء ديسكورد"
    ],
    "code": "import discord\nfrom discord import app_commands\nfrom discord.ext import commands, tasks\n\nclass StatsVCCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.channels: dict[int, tuple[int, int]] = {}\n        self.update_stats.start()\n\n    def cog_unload(self):\n        self.update_stats.cancel()\n\n    @tasks.loop(minutes=10)\n    async def update_stats(self):\n        for gid, (members_cid, bots_cid) in list(self.channels.items()):\n            guild = self.bot.get_guild(gid)\n            if not guild:\n                continue\n            humans = sum(1 for m in guild.members if not m.bot)\n            bots = sum(1 for m in guild.members if m.bot)\n            mc = guild.get_channel(members_cid)\n            bc = guild.get_channel(bots_cid)\n            if mc:\n                await mc.edit(name=f\"👥 الأعضاء: {humans}\")\n            if bc:\n                await bc.edit(name=f\"🤖 البوتات: {bots}\")\n\n    @app_commands.command(name=\"setup-stats\", description=\"إنشاء رومات عداد الأعضاء والبوتات\")\n    @app_commands.checks.has_permissions(administrator=True)\n    async def setup_stats(self, interaction: discord.Interaction):\n        guild = interaction.guild\n        overwrite = {guild.default_role: discord.PermissionOverwrite(connect=False)}\n        cat = await guild.create_category(\"📊 إحصائيات السيرفر\", overwrites=overwrite)\n        mc = await guild.create_voice_channel(\"👥 الأعضاء: ...\", category=cat)\n        bc = await guild.create_voice_channel(\"🤖 البوتات: ...\", category=cat)\n        self.channels[guild.id] = (mc.id, bc.id)\n        await self.update_stats()\n        await interaction.response.send_message(\"تم إنشاء رومات الإحصائيات (تتحدث كل 10 دقائق).\", ephemeral=True)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(StatsVCCog(bot))"
  },
  {
    "num": 16,
    "id": "dc_js_bot_core",
    "cat": "dc_js",
    "catLabel": "أنظمة وبوتات Discord.js v14 الحديثة (10)",
    "lang": "js",
    "title": "Discord.js v14: هيكل بوت كامل مع تحميل الأوامر والأحداث",
    "triggers": [
      "هيكل discord.js",
      "discord.js v14 core",
      "بوت ديسكورد جافاسكربت"
    ],
    "code": "const fs = require('fs');\nconst path = require('path');\nconst { Client, Collection, GatewayIntentBits, REST, Routes } = require('discord.js');\nrequire('dotenv').config();\n\nconst client = new Client({\n  intents: [\n    GatewayIntentBits.Guilds,\n    GatewayIntentBits.GuildMessages,\n    GatewayIntentBits.MessageContent,\n    GatewayIntentBits.GuildMembers,\n  ],\n});\n\nclient.commands = new Collection();\nconst slashData = [];\n\nconst cmdDir = path.join(__dirname, 'commands');\nif (fs.existsSync(cmdDir)) {\n  for (const file of fs.readdirSync(cmdDir).filter(f => f.endsWith('.js'))) {\n    const cmd = require(path.join(cmdDir, file));\n    client.commands.set(cmd.data.name, cmd);\n    slashData.push(cmd.data.toJSON());\n  }\n}\n\nclient.once('ready', async () => {\n  console.log(`Logged in as ${client.user.tag}`);\n  const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);\n  await rest.put(\n    Routes.applicationGuildCommands(client.user.id, process.env.GUILD_ID),\n    { body: slashData }\n  );\n  console.log(`Synced ${slashData.length} slash commands.`);\n});\n\nclient.on('interactionCreate', async (interaction) => {\n  if (!interaction.isChatInputCommand()) return;\n  const cmd = client.commands.get(interaction.commandName);\n  if (!cmd) return;\n  try {\n    await cmd.execute(interaction, client);\n  } catch (err) {\n    console.error(err);\n    const msg = { content: 'صار خطأ أثناء تنفيذ الأمر.', ephemeral: true };\n    if (interaction.replied || interaction.deferred) await interaction.followUp(msg);\n    else await interaction.reply(msg);\n  }\n});\n\nclient.login(process.env.DISCORD_TOKEN);"
  },
  {
    "num": 17,
    "id": "dc_js_tickets",
    "cat": "dc_js",
    "catLabel": "أنظمة وبوتات Discord.js v14 الحديثة (10)",
    "lang": "js",
    "title": "Discord.js v14: نظام تذاكر بأزرار فتح وإغلاق وإنشاء روم خاص",
    "triggers": [
      "تيكت discord.js",
      "discord.js tickets",
      "نظام تذاكر نود"
    ],
    "code": "const { ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, PermissionFlagsBits, EmbedBuilder } = require('discord.js');\n\nasync function sendTicketPanel(channel) {\n  const embed = new EmbedBuilder()\n    .setTitle('الدعم الفني')\n    .setDescription('اضغط الزر بالأسفل لفتح تذكرة خاصة مع الإدارة.')\n    .setColor(0x3b82f6);\n  const row = new ActionRowBuilder().addComponents(\n    new ButtonBuilder().setCustomId('tk_open').setLabel('فتح تذكرة').setStyle(ButtonStyle.Primary)\n  );\n  await channel.send({ embeds: [embed], components: [row] });\n}\n\nasync function handleTicketInteraction(interaction) {\n  if (!interaction.isButton()) return;\n  if (interaction.customId === 'tk_open') {\n    const ch = await interaction.guild.channels.create({\n      name: `ticket-${interaction.user.username}`.slice(0, 90),\n      type: ChannelType.GuildText,\n      permissionOverwrites: [\n        { id: interaction.guild.id, deny: [PermissionFlagsBits.ViewChannel] },\n        { id: interaction.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },\n      ],\n    });\n    const closeRow = new ActionRowBuilder().addComponents(\n      new ButtonBuilder().setCustomId('tk_close').setLabel('إغلاق التذكرة').setStyle(ButtonStyle.Danger)\n    );\n    await ch.send({ content: `أهلاً ${interaction.user}! اشرح مشكلتك هنا.`, components: [closeRow] });\n    return interaction.reply({ content: `تم فتح تذكرتك: ${ch}`, ephemeral: true });\n  }\n  if (interaction.customId === 'tk_close') {\n    await interaction.reply({ content: 'سيتم إغلاق التذكرة خلال 3 ثوان...', ephemeral: true });\n    setTimeout(() => interaction.channel.delete().catch(() => {}), 3000);\n  }\n}\n\nmodule.exports = { sendTicketPanel, handleTicketInteraction };"
  },
  {
    "num": 18,
    "id": "dc_js_mod",
    "cat": "dc_js",
    "catLabel": "أنظمة وبوتات Discord.js v14 الحديثة (10)",
    "lang": "js",
    "title": "Discord.js v14: أوامر Slash للإشراف (Ban / Kick / Timeout / Purge)",
    "triggers": [
      "مودريشن discord.js",
      "اوامر اشراف نود",
      "slash ban kick timeout"
    ],
    "code": "const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');\n\nconst modCommands = [\n  new SlashCommandBuilder()\n    .setName('timeout')\n    .setDescription('كتم مؤقت لعضو بالدقائق')\n    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers)\n    .addUserOption(o => o.setName('user').setDescription('العضو').setRequired(true))\n    .addIntegerOption(o => o.setName('minutes').setDescription('المدة بالدقائق').setRequired(true))\n    .addStringOption(o => o.setName('reason').setDescription('السبب')),\n\n  new SlashCommandBuilder()\n    .setName('purge')\n    .setDescription('حذف رسائل')\n    .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages)\n    .addIntegerOption(o => o.setName('amount').setDescription('1-100').setRequired(true)),\n];\n\nasync function executeMod(interaction) {\n  if (interaction.commandName === 'timeout') {\n    const member = interaction.options.getMember('user');\n    const mins = Math.min(40320, Math.max(1, interaction.options.getInteger('minutes')));\n    const reason = interaction.options.getString('reason') || 'بدون سبب';\n    await member.timeout(mins * 60 * 1000, reason);\n    return interaction.reply(`تم كتم ${member} لمدة ${mins} دقيقة | ${reason}`);\n  }\n  if (interaction.commandName === 'purge') {\n    const amt = Math.min(100, Math.max(1, interaction.options.getInteger('amount')));\n    const deleted = await interaction.channel.bulkDelete(amt, true);\n    return interaction.reply({ content: `تم حذف ${deleted.size} رسالة.`, ephemeral: true });\n  }\n}\n\nmodule.exports = { modCommands, executeMod };"
  },
  {
    "num": 19,
    "id": "dc_js_economy",
    "cat": "dc_js",
    "catLabel": "أنظمة وبوتات Discord.js v14 الحديثة (10)",
    "lang": "js",
    "title": "Discord.js v14: نظام اقتصاد (محفظة + بنك + يومي + إيداع/سحب)",
    "triggers": [
      "اقتصاد discord.js",
      "نظام عملات نود",
      "wallet bank discord.js"
    ],
    "code": "const fs = require('fs');\nconst FILE = './eco.json';\n\nfunction loadEco() {\n  return fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {};\n}\nfunction saveEco(data) {\n  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));\n}\nfunction getUser(data, gid, uid) {\n  const key = `${gid}:${uid}`;\n  if (!data[key]) data[key] = { wallet: 0, bank: 0, lastDaily: 0 };\n  return data[key];\n}\n\nfunction claimDaily(gid, uid) {\n  const data = loadEco();\n  const u = getUser(data, gid, uid);\n  const now = Date.now();\n  if (now - u.lastDaily < 86400000) return { ok: false, waitMs: 86400000 - (now - u.lastDaily) };\n  const reward = 250 + Math.floor(Math.random() * 350);\n  u.wallet += reward;\n  u.lastDaily = now;\n  saveEco(data);\n  return { ok: true, reward, wallet: u.wallet };\n}\n\nfunction deposit(gid, uid, amount) {\n  const data = loadEco();\n  const u = getUser(data, gid, uid);\n  if (amount <= 0 || u.wallet < amount) return false;\n  u.wallet -= amount;\n  u.bank += amount;\n  saveEco(data);\n  return true;\n}\n\nmodule.exports = { loadEco, saveEco, getUser, claimDaily, deposit };"
  },
  {
    "num": 20,
    "id": "dc_js_giveaway",
    "cat": "dc_js",
    "catLabel": "أنظمة وبوتات Discord.js v14 الحديثة (10)",
    "lang": "js",
    "title": "Discord.js v14: سحب Giveaway بزر اشتراك وسحب فائز تلقائي",
    "triggers": [
      "قيف اواي discord.js",
      "giveaway node"
    ],
    "code": "const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');\n\nasync function startGiveaway(channel, prize, minutes, winnerCount = 1) {\n  const entries = new Set();\n  const embed = new EmbedBuilder()\n    .setTitle('🎉 سحب جديد!')\n    .setDescription(`**الجائزة:** ${prize}\\n**عدد الفائزين:** ${winnerCount}\\nينتهي بعد ${minutes} دقيقة`)\n    .setColor(0xa855f7);\n\n  const btn = new ButtonBuilder().setCustomId('gw_join').setLabel('اشترك (0)').setStyle(ButtonStyle.Success);\n  const msg = await channel.send({ embeds: [embed], components: [new ActionRowBuilder().addComponents(btn)] });\n\n  const collector = msg.createMessageComponentCollector({ time: minutes * 60 * 1000 });\n  collector.on('collect', async (i) => {\n    if (entries.has(i.user.id)) entries.delete(i.user.id);\n    else entries.add(i.user.id);\n    btn.setLabel(`اشترك (${entries.size})`);\n    await i.update({ components: [new ActionRowBuilder().addComponents(btn)] });\n  });\n\n  collector.on('end', async () => {\n    btn.setDisabled(true);\n    await msg.edit({ components: [new ActionRowBuilder().addComponents(btn)] });\n    const pool = [...entries];\n    if (!pool.length) return msg.reply('انتهى السحب — لا يوجد مشاركون.');\n    const winners = pool.sort(() => Math.random() - 0.5).slice(0, winnerCount);\n    await msg.reply(`🏆 الفائزون بـ **${prize}**: ${winners.map(id => `<@${id}>`).join(', ')}`);\n  });\n}\n\nmodule.exports = { startGiveaway };"
  },
  {
    "num": 21,
    "id": "dc_js_verify",
    "cat": "dc_js",
    "catLabel": "أنظمة وبوتات Discord.js v14 الحديثة (10)",
    "lang": "js",
    "title": "Discord.js v14: بوابة تفعيل برمز تحقق عشوائي (Modal + Role)",
    "triggers": [
      "تفعيل discord.js",
      "verify captcha button node"
    ],
    "code": "const { ActionRowBuilder, ButtonBuilder, ButtonStyle, ModalBuilder, TextInputBuilder, TextInputStyle } = require('discord.js');\nconst codes = new Map();\n\nfunction randomCode(len = 5) {\n  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';\n  return Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join('');\n}\n\nasync function handleVerify(interaction, verifiedRoleId) {\n  if (interaction.isButton() && interaction.customId === 'verify_start') {\n    const code = randomCode(5);\n    codes.set(interaction.user.id, code);\n    const modal = new ModalBuilder().setCustomId('verify_modal').setTitle(`اكتب الرمز: ${code}`);\n    modal.addComponents(\n      new ActionRowBuilder().addComponents(\n        new TextInputBuilder().setCustomId('code_in').setLabel('رمز التحقق').setStyle(TextInputStyle.Short).setRequired(true)\n      )\n    );\n    return interaction.showModal(modal);\n  }\n  if (interaction.isModalSubmit() && interaction.customId === 'verify_modal') {\n    const entered = interaction.fields.getTextInputValue('code_in').trim().toUpperCase();\n    if (entered !== codes.get(interaction.user.id)) {\n      return interaction.reply({ content: 'الرمز غير صحيح، حاول مرة ثانية.', ephemeral: true });\n    }\n    codes.delete(interaction.user.id);\n    await interaction.member.roles.add(verifiedRoleId);\n    return interaction.reply({ content: '✅ تم تفعيل حسابك بنجاح!', ephemeral: true });\n  }\n}\n\nmodule.exports = { handleVerify };"
  },
  {
    "num": 22,
    "id": "dc_js_welcome",
    "cat": "dc_js",
    "catLabel": "أنظمة وبوتات Discord.js v14 الحديثة (10)",
    "lang": "js",
    "title": "Discord.js v14: ترحيب Embed + رتبة تلقائية + لوق المغادرة",
    "triggers": [
      "ترحيب discord.js",
      "welcome autorole node"
    ],
    "code": "const { EmbedBuilder } = require('discord.js');\n\nfunction registerWelcome(client, { welcomeChannelId, leaveChannelId, autoRoleId }) {\n  client.on('guildMemberAdd', async (member) => {\n    if (autoRoleId) await member.roles.add(autoRoleId).catch(() => {});\n    const ch = member.guild.channels.cache.get(welcomeChannelId);\n    if (!ch) return;\n    const embed = new EmbedBuilder()\n      .setTitle('مرحباً بك!')\n      .setDescription(`منور ${member}! أنت العضو رقم **${member.guild.memberCount}**.`)\n      .setThumbnail(member.user.displayAvatarURL())\n      .setColor(0x22c55e);\n    ch.send({ embeds: [embed] });\n  });\n\n  client.on('guildMemberRemove', (member) => {\n    const ch = member.guild.channels.cache.get(leaveChannelId);\n    if (ch) ch.send(`👋 غادر **${member.user.tag}** السيرفر.`);\n  });\n}\n\nmodule.exports = { registerWelcome };"
  },
  {
    "num": 23,
    "id": "dc_js_roles_menu",
    "cat": "dc_js",
    "catLabel": "أنظمة وبوتات Discord.js v14 الحديثة (10)",
    "lang": "js",
    "title": "Discord.js v14: قائمة اختيار الرتب الذاتية (StringSelectMenu)",
    "triggers": [
      "رتب discord.js",
      "select menu roles node"
    ],
    "code": "const { ActionRowBuilder, StringSelectMenuBuilder } = require('discord.js');\n\nfunction buildRoleMenu(roleMap) {\n  const options = Object.entries(roleMap).map(([label, roleId]) => ({ label, value: roleId }));\n  return new ActionRowBuilder().addComponents(\n    new StringSelectMenuBuilder()\n      .setCustomId('self_roles')\n      .setPlaceholder('اختر رتبك...')\n      .setMinValues(0)\n      .setMaxValues(options.length)\n      .addOptions(options)\n  );\n}\n\nasync function handleRoleMenu(interaction, allRoleIds) {\n  if (!interaction.isStringSelectMenu() || interaction.customId !== 'self_roles') return;\n  const chosen = new Set(interaction.values);\n  for (const rid of allRoleIds) {\n    if (chosen.has(rid)) await interaction.member.roles.add(rid).catch(() => {});\n    else await interaction.member.roles.remove(rid).catch(() => {});\n  }\n  await interaction.reply({ content: 'تم تحديث رتبك بنجاح!', ephemeral: true });\n}\n\nmodule.exports = { buildRoleMenu, handleRoleMenu };"
  },
  {
    "num": 24,
    "id": "dc_js_suggest",
    "cat": "dc_js",
    "catLabel": "أنظمة وبوتات Discord.js v14 الحديثة (10)",
    "lang": "js",
    "title": "Discord.js v14: نظام اقتراحات بـ Modal وتصويت بالإيموجي",
    "triggers": [
      "اقتراحات discord.js",
      "suggestions modal node"
    ],
    "code": "const { EmbedBuilder, ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');\n\nasync function openSuggestModal(interaction) {\n  const modal = new ModalBuilder().setCustomId('sug_modal').setTitle('اقتراح جديد');\n  modal.addComponents(\n    new ActionRowBuilder().addComponents(\n      new TextInputBuilder().setCustomId('sug_text').setLabel('اكتب اقتراحك').setStyle(TextInputStyle.Paragraph).setRequired(true)\n    )\n  );\n  await interaction.showModal(modal);\n}\n\nasync function handleSuggestSubmit(interaction, suggestChannelId) {\n  if (!interaction.isModalSubmit() || interaction.customId !== 'sug_modal') return;\n  const text = interaction.fields.getTextInputValue('sug_text');\n  const ch = interaction.guild.channels.cache.get(suggestChannelId) || interaction.channel;\n  const embed = new EmbedBuilder()\n    .setTitle('💡 اقتراح جديد')\n    .setDescription(text)\n    .setFooter({ text: interaction.user.tag })\n    .setColor(0xfacc15);\n  const msg = await ch.send({ embeds: [embed] });\n  await msg.react('👍');\n  await msg.react('👎');\n  await interaction.reply({ content: 'تم نشر اقتراحك!', ephemeral: true });\n}\n\nmodule.exports = { openSuggestModal, handleSuggestSubmit };"
  },
  {
    "num": 25,
    "id": "dc_js_webhook_log",
    "cat": "dc_js",
    "catLabel": "أنظمة وبوتات Discord.js v14 الحديثة (10)",
    "lang": "js",
    "title": "Discord.js v14: Anti-Crash + إرسال الأخطاء إلى Discord Webhook",
    "triggers": [
      "webhook log discord.js",
      "anti crash node bot",
      "حمايه البوت من الكراش"
    ],
    "code": "const { WebhookClient, EmbedBuilder } = require('discord.js');\n\nfunction attachAntiCrash(webhookUrl) {\n  const hook = webhookUrl ? new WebhookClient({ url: webhookUrl }) : null;\n\n  async function report(title, err) {\n    console.error(`[${title}]`, err);\n    if (!hook) return;\n    const text = String(err?.stack || err).slice(0, 1800);\n    const embed = new EmbedBuilder()\n      .setTitle(`🚨 ${title}`)\n      .setDescription(`\\`\\`\\`js\\n${text}\\n\\`\\`\\``)\n      .setColor(0xef4444)\n      .setTimestamp();\n    await hook.send({ embeds: [embed] }).catch(() => {});\n  }\n\n  process.on('unhandledRejection', (err) => report('Unhandled Rejection', err));\n  process.on('uncaughtException', (err) => report('Uncaught Exception', err));\n}\n\nmodule.exports = { attachAntiCrash };"
  },
  {
    "num": 26,
    "id": "dc_py_music_core",
    "cat": "music",
    "catLabel": "بوتات الموسيقى والراديو 24/7 (4)",
    "lang": "python",
    "title": "Discord.py 2.x: بوت موسيقى كامل (yt-dlp + FFmpeg + Queue + Skip/Loop/Shuffle/Volume)",
    "triggers": [
      "بوت موسيقي ديسكورد",
      "discord music bot",
      "yt-dlp ffmpeg music",
      "تشغيل اغاني ديسكورد"
    ],
    "code": "import asyncio\nimport random\nfrom collections import deque\nimport discord\nfrom discord import app_commands\nfrom discord.ext import commands\nimport yt_dlp\n\nYTDL_OPTS = {\n    \"format\": \"bestaudio/best\",\n    \"noplaylist\": True,\n    \"quiet\": True,\n    \"default_search\": \"ytsearch\",\n}\nFFMPEG_OPTS = {\n    \"before_options\": \"-reconnect 1 -reconnect_streamed 1 -reconnect_delay_max 5\",\n    \"options\": \"-vn\",\n}\n\nclass MusicPlayer:\n    def __init__(self):\n        self.queue: deque[dict] = deque()\n        self.current: dict | None = None\n        self.loop_song: bool = False\n        self.volume: float = 0.5\n\ndef fetch_track(query: str) -> dict:\n    with yt_dlp.YoutubeDL(YTDL_OPTS) as ydl:\n        info = ydl.extract_info(query, download=False)\n        if \"entries\" in info:\n            info = info[\"entries\"][0]\n        return {\n            \"title\": info.get(\"title\", \"Unknown\"),\n            \"url\": info[\"url\"],\n            \"webpage_url\": info.get(\"webpage_url\", \"\"),\n            \"duration\": info.get(\"duration\", 0),\n        }\n\nclass MusicCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.players: dict[int, MusicPlayer] = {}\n\n    def get_player(self, guild_id: int) -> MusicPlayer:\n        if guild_id not in self.players:\n            self.players[guild_id] = MusicPlayer()\n        return self.players[guild_id]\n\n    async def play_next(self, guild: discord.Guild):\n        vc = guild.voice_client\n        if not vc or not vc.is_connected():\n            return\n        pl = self.get_player(guild.id)\n        if pl.loop_song and pl.current:\n            track = pl.current\n        elif pl.queue:\n            track = pl.queue.popleft()\n            pl.current = track\n        else:\n            pl.current = None\n            return\n\n        source = discord.PCMVolumeTransformer(\n            discord.FFmpegPCMAudio(track[\"url\"], **FFMPEG_OPTS),\n            volume=pl.volume,\n        )\n\n        def after_play(err):\n            if err:\n                print(\"Player error:\", err)\n            asyncio.run_coroutine_threadsafe(self.play_next(guild), self.bot.loop)\n\n        vc.play(source, after=after_play)\n\n    @app_commands.command(name=\"play\", description=\"تشغيل مقطع صوتي من YouTube أو بالبحث\")\n    async def play(self, interaction: discord.Interaction, query: str):\n        if not interaction.user.voice or not interaction.user.voice.channel:\n            return await interaction.response.send_message(\"ادخل روم صوتي أولاً.\", ephemeral=True)\n        await interaction.response.defer()\n        vc = interaction.guild.voice_client\n        if not vc:\n            vc = await interaction.user.voice.channel.connect()\n        elif vc.channel != interaction.user.voice.channel:\n            await vc.move_to(interaction.user.voice.channel)\n\n        track = await asyncio.to_thread(fetch_track, query)\n        pl = self.get_player(interaction.guild.id)\n        pl.queue.append(track)\n        if not vc.is_playing() and not vc.is_paused():\n            await self.play_next(interaction.guild)\n            await interaction.followup.send(f\"▶️ جاري تشغيل: **{track['title']}**\")\n        else:\n            await interaction.followup.send(f\"➕ أُضيف للطابور (#{len(pl.queue)}): **{track['title']}**\")\n\n    @app_commands.command(name=\"skip\", description=\"تخطي المقطع الحالي\")\n    async def skip(self, interaction: discord.Interaction):\n        vc = interaction.guild.voice_client\n        if vc and (vc.is_playing() or vc.is_paused()):\n            vc.stop()\n            return await interaction.response.send_message(\"⏭️ تم التخطي.\")\n        await interaction.response.send_message(\"ماكو شيء شغال حالياً.\", ephemeral=True)\n\n    @app_commands.command(name=\"pause\", description=\"إيقاف مؤقت\")\n    async def pause(self, interaction: discord.Interaction):\n        vc = interaction.guild.voice_client\n        if vc and vc.is_playing():\n            vc.pause()\n            return await interaction.response.send_message(\"⏸️ تم الإيقاف المؤقت.\")\n        await interaction.response.send_message(\"لا يوجد تشغيل نشط.\", ephemeral=True)\n\n    @app_commands.command(name=\"resume\", description=\"استئناف التشغيل\")\n    async def resume(self, interaction: discord.Interaction):\n        vc = interaction.guild.voice_client\n        if vc and vc.is_paused():\n            vc.resume()\n            return await interaction.response.send_message(\"▶️ تم الاستئناف.\")\n        await interaction.response.send_message(\"المقطع ليس متوقفاً.\", ephemeral=True)\n\n    @app_commands.command(name=\"loop\", description=\"تفعيل/إيقاف تكرار المقطع الحالي\")\n    async def loop(self, interaction: discord.Interaction):\n        pl = self.get_player(interaction.guild.id)\n        pl.loop_song = not pl.loop_song\n        await interaction.response.send_message(f\"🔁 التكرار: **{'مفعل' if pl.loop_song else 'متوقف'}**\")\n\n    @app_commands.command(name=\"shuffle\", description=\"خلط الطابور عشوائياً\")\n    async def shuffle(self, interaction: discord.Interaction):\n        pl = self.get_player(interaction.guild.id)\n        items = list(pl.queue)\n        random.shuffle(items)\n        pl.queue = deque(items)\n        await interaction.response.send_message(\"🔀 تم خلط الطابور.\")\n\n    @app_commands.command(name=\"volume\", description=\"تعديل مستوى الصوت (0-100)\")\n    async def volume(self, interaction: discord.Interaction, level: app_commands.Range[int, 0, 100]):\n        pl = self.get_player(interaction.guild.id)\n        pl.volume = level / 100.0\n        vc = interaction.guild.voice_client\n        if vc and isinstance(vc.source, discord.PCMVolumeTransformer):\n            vc.source.volume = pl.volume\n        await interaction.response.send_message(f\"🔊 الصوت الآن: **{level}%**\")\n\n    @app_commands.command(name=\"queue\", description=\"عرض قائمة الانتظار\")\n    async def queue(self, interaction: discord.Interaction):\n        pl = self.get_player(interaction.guild.id)\n        now = pl.current[\"title\"] if pl.current else \"لا يوجد\"\n        upcoming = \"\\n\".join(f\"{i+1}. {t['title']}\" for i, t in enumerate(list(pl.queue)[:10])) or \"فارغ\"\n        embed = discord.Embed(title=\"🎶 قائمة التشغيل\", color=discord.Color.purple())\n        embed.add_field(name=\"الآن\", value=now, inline=False)\n        embed.add_field(name=\"القادم\", value=upcoming, inline=False)\n        await interaction.response.send_message(embed=embed)\n\n    @app_commands.command(name=\"stop\", description=\"إيقاف التشغيل ومغادرة الروم\")\n    async def stop(self, interaction: discord.Interaction):\n        vc = interaction.guild.voice_client\n        if vc:\n            pl = self.get_player(interaction.guild.id)\n            pl.queue.clear()\n            pl.current = None\n            await vc.disconnect()\n            return await interaction.response.send_message(\"⏹️ تم الإيقاف والمغادرة.\")\n        await interaction.response.send_message(\"البوت غير متصل بروم صوتي.\", ephemeral=True)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(MusicCog(bot))"
  },
  {
    "num": 27,
    "id": "dc_py_music_controls",
    "cat": "music",
    "catLabel": "بوتات الموسيقى والراديو 24/7 (4)",
    "lang": "python",
    "title": "Discord.py 2.x: لوحة تحكم موسيقى بالأزرار (Pause/Skip/Loop/Shuffle/Stop)",
    "triggers": [
      "لوحه موسيقي ديسكورد",
      "music buttons panel discord.py"
    ],
    "code": "import discord\n\nclass MusicControlView(discord.ui.View):\n    def __init__(self, music_cog, guild_id: int):\n        super().__init__(timeout=None)\n        self.cog = music_cog\n        self.guild_id = guild_id\n\n    @discord.ui.button(emoji=\"⏯️\", style=discord.ButtonStyle.primary, custom_id=\"m_toggle\")\n    async def toggle(self, interaction: discord.Interaction, button: discord.ui.Button):\n        vc = interaction.guild.voice_client\n        if not vc:\n            return await interaction.response.send_message(\"لا يوجد تشغيل.\", ephemeral=True)\n        if vc.is_playing():\n            vc.pause()\n            await interaction.response.send_message(\"⏸️ إيقاف مؤقت\", ephemeral=True)\n        elif vc.is_paused():\n            vc.resume()\n            await interaction.response.send_message(\"▶️ استئناف\", ephemeral=True)\n\n    @discord.ui.button(emoji=\"⏭️\", style=discord.ButtonStyle.secondary, custom_id=\"m_skip\")\n    async def skip(self, interaction: discord.Interaction, button: discord.ui.Button):\n        vc = interaction.guild.voice_client\n        if vc:\n            vc.stop()\n        await interaction.response.send_message(\"⏭️ تم التخطي\", ephemeral=True)\n\n    @discord.ui.button(emoji=\"🔁\", style=discord.ButtonStyle.secondary, custom_id=\"m_loop\")\n    async def loop(self, interaction: discord.Interaction, button: discord.ui.Button):\n        pl = self.cog.get_player(self.guild_id)\n        pl.loop_song = not pl.loop_song\n        await interaction.response.send_message(f\"🔁 التكرار: {'مفعل' if pl.loop_song else 'متوقف'}\", ephemeral=True)\n\n    @discord.ui.button(emoji=\"⏹️\", style=discord.ButtonStyle.danger, custom_id=\"m_stop\")\n    async def stop(self, interaction: discord.Interaction, button: discord.ui.Button):\n        vc = interaction.guild.voice_client\n        if vc:\n            pl = self.cog.get_player(self.guild_id)\n            pl.queue.clear()\n            await vc.disconnect()\n        await interaction.response.send_message(\"⏹️ تم الإيقاف\", ephemeral=True)"
  },
  {
    "num": 28,
    "id": "dc_py_music_radio",
    "cat": "music",
    "catLabel": "بوتات الموسيقى والراديو 24/7 (4)",
    "lang": "python",
    "title": "Discord.py 2.x: بوت راديو وبث مباشر 24/7 مع إعادة اتصال تلقائية",
    "triggers": [
      "راديو ديسكورد 24",
      "lofi bot discord.py",
      "بث صوتي مستمر"
    ],
    "code": "import discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nSTATIONS = {\n    \"lofi\": \"https://streams.ilovemusic.de/iloveradio17.mp3\",\n    \"chill\": \"https://streams.ilovemusic.de/iloveradio1.mp3\",\n}\n\nclass RadioCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n\n    @app_commands.command(name=\"radio\", description=\"تشغيل محطة راديو 24/7\")\n    @app_commands.choices(station=[\n        app_commands.Choice(name=\"Lo-Fi Chill\", value=\"lofi\"),\n        app_commands.Choice(name=\"Pop Radio\", value=\"chill\"),\n    ])\n    async def radio(self, interaction: discord.Interaction, station: app_commands.Choice[str]):\n        if not interaction.user.voice:\n            return await interaction.response.send_message(\"ادخل روم صوتي أولاً.\", ephemeral=True)\n        vc = interaction.guild.voice_client or await interaction.user.voice.channel.connect()\n        url = STATIONS[station.value]\n        src = discord.FFmpegPCMAudio(url, before_options=\"-reconnect 1 -reconnect_streamed 1 -reconnect_delay_max 5\", options=\"-vn\")\n        if vc.is_playing():\n            vc.stop()\n        vc.play(src)\n        await interaction.response.send_message(f\"📻 شغال الآن: **{station.name}**\")\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(RadioCog(bot))"
  },
  {
    "num": 29,
    "id": "dc_js_music_lavalink",
    "cat": "music",
    "catLabel": "بوتات الموسيقى والراديو 24/7 (4)",
    "lang": "js",
    "title": "Discord.js v14: مدير طابور موسيقى + لوحة أزرار تشغيل",
    "triggers": [
      "بوت موسيقي discord.js",
      "music queue node discord"
    ],
    "code": "const { ActionRowBuilder, ButtonBuilder, ButtonStyle, EmbedBuilder } = require('discord.js');\n\nclass GuildQueue {\n  constructor() {\n    this.tracks = [];\n    this.current = null;\n    this.loop = false;\n    this.volume = 50;\n  }\n  add(track) { this.tracks.push(track); }\n  next() {\n    if (this.loop && this.current) return this.current;\n    this.current = this.tracks.shift() || null;\n    return this.current;\n  }\n  shuffle() {\n    for (let i = this.tracks.length - 1; i > 0; i--) {\n      const j = Math.floor(Math.random() * (i + 1));\n      [this.tracks[i], this.tracks[j]] = [this.tracks[j], this.tracks[i]];\n    }\n  }\n  buildNowPlaying() {\n    const embed = new EmbedBuilder()\n      .setTitle('🎶 الآن يعمل')\n      .setDescription(this.current ? `**${this.current.title}**` : 'لا يوجد مقطع')\n      .setFooter({ text: `الطابور: ${this.tracks.length} | الصوت: ${this.volume}% | التكرار: ${this.loop ? 'نعم' : 'لا'}` })\n      .setColor(0x8b5cf6);\n    const row = new ActionRowBuilder().addComponents(\n      new ButtonBuilder().setCustomId('mus_pause').setEmoji('⏯️').setStyle(ButtonStyle.Primary),\n      new ButtonBuilder().setCustomId('mus_skip').setEmoji('⏭️').setStyle(ButtonStyle.Secondary),\n      new ButtonBuilder().setCustomId('mus_loop').setEmoji('🔁').setStyle(ButtonStyle.Secondary),\n      new ButtonBuilder().setCustomId('mus_stop').setEmoji('⏹️').setStyle(ButtonStyle.Danger)\n    );\n    return { embeds: [embed], components: [row] };\n  }\n}\n\nmodule.exports = { GuildQueue };"
  },
  {
    "num": 30,
    "id": "dc_game_xo",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #1 — XO (Tic-Tac-Toe) بأزرار 3×3 للاعبين",
    "triggers": [
      "لعبه xo ديسكورد",
      "tic tac toe discord.py",
      "اكس او شات"
    ],
    "code": "import discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nWINS = [(0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6)]\n\nclass XOButton(discord.ui.Button):\n    def __init__(self, idx: int):\n        super().__init__(label=\"\\u200b\", style=discord.ButtonStyle.secondary, row=idx // 3)\n        self.idx = idx\n\n    async def callback(self, interaction: discord.Interaction):\n        view: XOView = self.view\n        if interaction.user.id != view.turn_id:\n            return await interaction.response.send_message(\"مو دورك الآن!\", ephemeral=True)\n        if view.board[self.idx] != \"\":\n            return\n        mark = \"X\" if view.turn_id == view.p1.id else \"O\"\n        view.board[self.idx] = mark\n        self.label = mark\n        self.style = discord.ButtonStyle.danger if mark == \"X\" else discord.ButtonStyle.success\n        self.disabled = True\n\n        winner = view.check_winner()\n        if winner:\n            for c in view.children: c.disabled = True\n            return await interaction.response.edit_message(content=f\"🏆 الفائز: {interaction.user.mention} ({mark})!\", view=view)\n        if all(view.board):\n            return await interaction.response.edit_message(content=\"🤝 تعادل!\", view=view)\n\n        view.turn_id = view.p2.id if view.turn_id == view.p1.id else view.p1.id\n        next_p = view.p1 if view.turn_id == view.p1.id else view.p2\n        await interaction.response.edit_message(content=f\"دور: {next_p.mention}\", view=view)\n\nclass XOView(discord.ui.View):\n    def __init__(self, p1: discord.Member, p2: discord.Member):\n        super().__init__(timeout=180)\n        self.p1, self.p2 = p1, p2\n        self.turn_id = p1.id\n        self.board = [\"\"] * 9\n        for i in range(9): self.add_item(XOButton(i))\n\n    def check_winner(self):\n        for a, b, c in WINS:\n            if self.board[a] and self.board[a] == self.board[b] == self.board[c]:\n                return self.board[a]\n        return None"
  },
  {
    "num": 31,
    "id": "dc_game_connect4",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #2 — Connect 4 (شبكة 6×7 بأزرار إسقاط)",
    "triggers": [
      "كونكت 4 ديسكورد",
      "connect4 discord.py",
      "اربع بالصف"
    ],
    "code": "import discord\n\nCOLS, ROWS = 7, 6\n\nclass Connect4View(discord.ui.View):\n    def __init__(self, p1: discord.Member, p2: discord.Member):\n        super().__init__(timeout=240)\n        self.p1, self.p2 = p1, p2\n        self.turn = 1\n        self.grid = [[0] * COLS for _ in range(ROWS)]\n        for c in range(COLS):\n            btn = discord.ui.Button(label=str(c + 1), style=discord.ButtonStyle.primary, row=c // 4)\n            btn.callback = self._drop(c)\n            self.add_item(btn)\n\n    def render(self) -> str:\n        syms = {0: \"⚪\", 1: \"🔴\", 2: \"🟡\"}\n        return \"\\n\".join(\"\".join(syms[x] for x in row) for row in self.grid) + \"\\n1️⃣2️⃣3️⃣4️⃣5️⃣6️⃣7️⃣\"\n\n    def won(self, p: int) -> bool:\n        for r in range(ROWS):\n            for c in range(COLS):\n                for dr, dc in ((0,1),(1,0),(1,1),(1,-1)):\n                    if all(0 <= r+i*dr < ROWS and 0 <= c+i*dc < COLS and self.grid[r+i*dr][c+i*dc] == p for i in range(4)):\n                        return True\n        return False\n\n    def _drop(self, col: int):\n        async def cb(interaction: discord.Interaction):\n            cur = self.p1 if self.turn == 1 else self.p2\n            if interaction.user.id != cur.id:\n                return await interaction.response.send_message(\"مو دورك!\", ephemeral=True)\n            row = next((r for r in range(ROWS-1, -1, -1) if self.grid[r][col] == 0), None)\n            if row is None:\n                return await interaction.response.send_message(\"العمود ممتلئ!\", ephemeral=True)\n            self.grid[row][col] = self.turn\n            if self.won(self.turn):\n                for item in self.children: item.disabled = True\n                return await interaction.response.edit_message(content=f\"🏆 فاز {cur.mention}!\\n{self.render()}\", view=self)\n            self.turn = 2 if self.turn == 1 else 1\n            nxt = self.p1 if self.turn == 1 else self.p2\n            await interaction.response.edit_message(content=f\"دور {nxt.mention}:\\n{self.render()}\", view=self)\n        return cb"
  },
  {
    "num": 32,
    "id": "dc_game_rps",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #3 — حجر ورقة مقص بأزرار ضد البوت",
    "triggers": [
      "حجر ورقه مقص ديسكورد",
      "rps discord.py"
    ],
    "code": "import random\nimport discord\n\nCHOICES = {\"حجر\": \"🪨\", \"ورقة\": \"📄\", \"مقص\": \"✂️\"}\nBEATS = {\"حجر\": \"مقص\", \"ورقة\": \"حجر\", \"مقص\": \"ورقة\"}\n\nclass RPSView(discord.ui.View):\n    def __init__(self, player_id: int):\n        super().__init__(timeout=60)\n        self.player_id = player_id\n\n    async def _play(self, interaction: discord.Interaction, user_pick: str):\n        if interaction.user.id != self.player_id:\n            return await interaction.response.send_message(\"افتح لعبتك الخاصة!\", ephemeral=True)\n        bot_pick = random.choice(list(CHOICES))\n        if user_pick == bot_pick:\n            res = \"🤝 تعادل!\"\n        elif BEATS[user_pick] == bot_pick:\n            res = \"🏆 فزت!\"\n        else:\n            res = \"😢 خسرت!\"\n        for c in self.children: c.disabled = True\n        await interaction.response.edit_message(\n            content=f\"اخترت: {CHOICES[user_pick]} {user_pick}\\nالبوت اختار: {CHOICES[bot_pick]} {bot_pick}\\n**{res}**\",\n            view=self,\n        )\n\n    @discord.ui.button(label=\"حجر\", emoji=\"🪨\", style=discord.ButtonStyle.secondary)\n    async def rock(self, i, b): await self._play(i, \"حجر\")\n    @discord.ui.button(label=\"ورقة\", emoji=\"📄\", style=discord.ButtonStyle.secondary)\n    async def paper(self, i, b): await self._play(i, \"ورقة\")\n    @discord.ui.button(label=\"مقص\", emoji=\"✂️\", style=discord.ButtonStyle.secondary)\n    async def scissors(self, i, b): await self._play(i, \"مقص\")"
  },
  {
    "num": 33,
    "id": "dc_game_hangman",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #4 — المشنقة (Hangman) لتخمين الكلمات مع محاولات",
    "triggers": [
      "المشنقه ديسكورد",
      "hangman discord.py",
      "تخمين كلمه"
    ],
    "code": "import random\nimport discord\n\nWORDS = [\"python\", \"discord\", \"roblox\", \"github\", \"sqlite\", \"docker\", \"server\", \"coding\"]\n\nclass HangmanSession:\n    def __init__(self):\n        self.word = random.choice(WORDS)\n        self.guessed: set[str] = set()\n        self.lives = 6\n\n    def display(self) -> str:\n        return \" \".join(c.upper() if c in self.guessed else \"⬜\" for c in self.word)\n\n    def guess(self, letter: str) -> str:\n        ch = letter.lower().strip()\n        if len(ch) != 1 or not ch.isalpha():\n            return \"اكتب حرفاً واحداً فقط.\"\n        if ch in self.guessed:\n            return \"خمنت هذا الحرف من قبل.\"\n        self.guessed.add(ch)\n        if ch not in self.word:\n            self.lives -= 1\n        if all(c in self.guessed for c in self.word):\n            return f\"🏆 فزت! الكلمة هي **{self.word.upper()}**\"\n        if self.lives <= 0:\n            return f\"💀 انتهت المحاولات! الكلمة كانت **{self.word.upper()}**\"\n        return f\"{self.display()}\\nالمحاولات المتبقية: ❤️ {self.lives} | المستخدمة: `{', '.join(sorted(self.guessed))}`\""
  },
  {
    "num": 34,
    "id": "dc_game_wordle",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #5 — Wordle (تخمين كلمة من 5 أحرف مع ألوان)",
    "triggers": [
      "ووردل ديسكورد",
      "wordle discord.py"
    ],
    "code": "import random\n\nWORDS5 = [\"coder\", \"stack\", \"debug\", \"botnet\"[:5], \"array\", \"react\", \"linux\", \"proxy\", \"guild\"]\n\nclass WordleGame:\n    def __init__(self):\n        self.secret = random.choice(WORDS5)\n        self.attempts = []\n        self.max_tries = 6\n\n    def check(self, guess: str) -> str:\n        g = guess.lower().strip()\n        if len(g) != 5:\n            return \"اكتب كلمة من 5 أحرف فقط.\"\n        row = []\n        for i, ch in enumerate(g):\n            if ch == self.secret[i]: row.append(\"🟩\")\n            elif ch in self.secret: row.append(\"🟨\")\n            else: row.append(\"⬛\")\n        self.attempts.append(f\"{''.join(row)} `{g.upper()}`\")\n        if g == self.secret:\n            return \"\\n\".join(self.attempts) + f\"\\n🏆 فزت في {len(self.attempts)} محاولات!\"\n        if len(self.attempts) >= self.max_tries:\n            return \"\\n\".join(self.attempts) + f\"\\n💀 الكلمة كانت: **{self.secret.upper()}**\"\n        return \"\\n\".join(self.attempts)"
  },
  {
    "num": 35,
    "id": "dc_game_trivia",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #6 — سباق أسئلة تقنية وبرمجة بأزرار فورية",
    "triggers": [
      "تريفيا ديسكورد",
      "سباق اسيله برمجه",
      "trivia race discord"
    ],
    "code": "import random\nimport discord\n\nQUESTIONS = [\n    (\"ما هي لغة تشغيل بوتات discord.py؟\", [\"Python\", \"PHP\", \"Ruby\", \"Go\"], 0),\n    (\"أي قاعدة بيانات تعمل كملف محلي بدون سيرفر؟\", [\"MySQL\", \"SQLite\", \"MongoDB\", \"Oracle\"], 1),\n    (\"أي كود HTTP يعني نجاح الطلب؟\", [\"404\", \"500\", \"200\", \"301\"], 2),\n    (\"ما اسم ملف التهيئة في Node.js؟\", [\"setup.py\", \"package.json\", \"pom.xml\", \"Cargo.toml\"], 1),\n]\n\nclass TriviaView(discord.ui.View):\n    def __init__(self, correct_idx: int):\n        super().__init__(timeout=30)\n        self.correct_idx = correct_idx\n        self.answered = False\n\n    def setup_buttons(self, options: list[str]):\n        for idx, opt in enumerate(options):\n            b = discord.ui.Button(label=opt, style=discord.ButtonStyle.primary)\n            b.callback = self._pick(idx)\n            self.add_item(b)\n\n    def _pick(self, idx: int):\n        async def cb(interaction: discord.Interaction):\n            if self.answered:\n                return await interaction.response.send_message(\"أحد سبقك بالإجابة!\", ephemeral=True)\n            self.answered = True\n            for c in self.children: c.disabled = True\n            if idx == self.correct_idx:\n                await interaction.response.edit_message(content=f\"🏆 أسرع إجابة صحيحة: {interaction.user.mention}!\", view=self)\n            else:\n                await interaction.response.edit_message(content=f\"❌ إجابة خاطئة من {interaction.user.mention}!\", view=self)\n        return cb"
  },
  {
    "num": 36,
    "id": "dc_game_typing",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #7 — سباق سرعة الكتابة (أول من يكتب الجملة صح)",
    "triggers": [
      "سباق كتابه ديسكورد",
      "fast typing discord.py"
    ],
    "code": "import random\nimport time\n\nSENTENCES = [\n    \"المبرمج الذكي يختبر كوده قبل رفعه\",\n    \"ديسكورد بايثون ممتع وسريع جداً\",\n    \"لا تكرر الكود ورتب ملفاتك بوضوح\",\n    \"النسخ الاحتياطي ينقذك من أي كارثة\",\n]\n\nclass TypingRace:\n    def __init__(self):\n        self.target = random.choice(SENTENCES)\n        self.start_time = time.monotonic()\n        self.finished = False\n\n    def check(self, text: str, username: str) -> str | None:\n        if self.finished:\n            return None\n        if text.strip() == self.target:\n            self.finished = True\n            elapsed = time.monotonic() - self.start_time\n            wpm = int((len(self.target.split()) / max(elapsed, 0.1)) * 60)\n            return f\"🏁 فاز **{username}** خلال **{elapsed:.2f} ثانية** (~{wpm} كلمة/دقيقة)!\"\n        return None"
  },
  {
    "num": 37,
    "id": "dc_game_scramble",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #8 — فك تشفير وترتيب حروف الكلمة (Scramble)",
    "triggers": [
      "ترتيب حروف ديسكورد",
      "word scramble discord"
    ],
    "code": "import random\n\nPOOL = [\"PYTHON\", \"JAVASCRIPT\", \"DISCORD\", \"ROBLOX\", \"DATABASE\", \"BACKEND\", \"SERVER\", \"GITHUB\"]\n\ndef make_scramble() -> tuple[str, str]:\n    word = random.choice(POOL)\n    letters = list(word)\n    random.shuffle(letters)\n    while \"\".join(letters) == word:\n        random.shuffle(letters)\n    return \"\".join(letters), word"
  },
  {
    "num": 38,
    "id": "dc_game_blackjack",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #9 — Blackjack بأزرار Hit / Stand",
    "triggers": [
      "بلاك جاك ديسكورد",
      "blackjack discord.py"
    ],
    "code": "import random\nimport discord\n\ndef draw_card() -> int:\n    return random.choice([2,3,4,5,6,7,8,9,10,10,10,10,11])\n\ndef score(hand: list[int]) -> int:\n    s = sum(hand)\n    aces = hand.count(11)\n    while s > 21 and aces:\n        s -= 10\n        aces -= 1\n    return s\n\nclass BlackjackView(discord.ui.View):\n    def __init__(self, user_id: int):\n        super().__init__(timeout=90)\n        self.user_id = user_id\n        self.player = [draw_card(), draw_card()]\n        self.dealer = [draw_card(), draw_card()]\n\n    def state(self, reveal=False) -> str:\n        d_txt = f\"{self.dealer} ({score(self.dealer)})\" if reveal else f\"[{self.dealer[0]}, ?]\"\n        return f\"أوراقك: {self.player} (**{score(self.player)}**)\\nالموزع: {d_txt}\"\n\n    @discord.ui.button(label=\"Hit (سحب)\", style=discord.ButtonStyle.primary)\n    async def hit(self, interaction: discord.Interaction, button: discord.ui.Button):\n        if interaction.user.id != self.user_id: return\n        self.player.append(draw_card())\n        if score(self.player) > 21:\n            for c in self.children: c.disabled = True\n            return await interaction.response.edit_message(content=f\"{self.state(True)}\\n💥 تجاوزت 21! خسرت.\", view=self)\n        await interaction.response.edit_message(content=self.state(), view=self)\n\n    @discord.ui.button(label=\"Stand (توقف)\", style=discord.ButtonStyle.success)\n    async def stand(self, interaction: discord.Interaction, button: discord.ui.Button):\n        if interaction.user.id != self.user_id: return\n        while score(self.dealer) < 17:\n            self.dealer.append(draw_card())\n        for c in self.children: c.disabled = True\n        p, d = score(self.player), score(self.dealer)\n        res = \"🏆 فزت!\" if (d > 21 or p > d) else (\"🤝 تعادل!\" if p == d else \"😢 خسرت!\")\n        await interaction.response.edit_message(content=f\"{self.state(True)}\\n**{res}**\", view=self)"
  },
  {
    "num": 39,
    "id": "dc_game_slots",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #10 — ماكينة الحظ (Slots) بمضاعفات جوائز",
    "triggers": [
      "سلوتس ديسكورد",
      "slot machine discord.py"
    ],
    "code": "import random\n\nREELS = [\"🍒\", \"🍋\", \"🔔\", \"💎\", \"7️⃣\"]\n\ndef spin_slots(bet: int = 100) -> tuple[str, int]:\n    a, b, c = random.choices(REELS, k=3)\n    if a == b == c:\n        mult = 10 if a == \"7️⃣\" else (6 if a == \"💎\" else 4)\n        payout = bet * mult\n        return f\"| {a} | {b} | {c} |\\n🎉 جاكبوت! ربحت **+{payout}** عملة!\", payout\n    if a == b or b == c or a == c:\n        payout = int(bet * 1.5)\n        return f\"| {a} | {b} | {c} |\\n✨ تطابق ثنائي! ربحت **+{payout}** عملة!\", payout\n    return f\"| {a} | {b} | {c} |\\n😢 حظ أوفر (-{bet})\", -bet"
  },
  {
    "num": 40,
    "id": "dc_game_coinflip",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #11 — رمية العملة (تحدي ضد البوت أو عضو)",
    "triggers": [
      "عمله ديسكورد",
      "coinflip duel discord"
    ],
    "code": "import random\n\ndef flip_coin(choice: str = \"صورة\") -> tuple[str, bool]:\n    result = random.choice([\"صورة\", \"كتابة\"])\n    won = (choice == result)\n    return f\"🪙 النتيجة: **{result}** — {'🏆 فزت!' if won else '😢 خسرت!'}\", won"
  },
  {
    "num": 41,
    "id": "dc_game_highlow",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #12 — أعلى أم أقل (سلسلة انتصارات Streak)",
    "triggers": [
      "اعلي او اقل ديسكورد",
      "higher lower game discord"
    ],
    "code": "import random\nimport discord\n\nclass HighLowView(discord.ui.View):\n    def __init__(self, user_id: int):\n        super().__init__(timeout=90)\n        self.user_id = user_id\n        self.current = random.randint(1, 100)\n        self.streak = 0\n\n    async def _guess(self, interaction: discord.Interaction, expect_high: bool):\n        if interaction.user.id != self.user_id: return\n        nxt = random.randint(1, 100)\n        ok = (nxt >= self.current) if expect_high else (nxt <= self.current)\n        if ok:\n            self.streak += 1\n            self.current = nxt\n            await interaction.response.edit_message(content=f\"✅ صح! الرقم الجديد: **{nxt}** | السلسلة: 🔥 {self.streak}\", view=self)\n        else:\n            for c in self.children: c.disabled = True\n            await interaction.response.edit_message(content=f\"❌ خطأ! الرقم كان **{nxt}** | سلسلتك: **{self.streak}**\", view=self)\n\n    @discord.ui.button(label=\"أعلى ⬆️\", style=discord.ButtonStyle.success)\n    async def higher(self, i, b): await self._guess(i, True)\n    @discord.ui.button(label=\"أقل ⬇️\", style=discord.ButtonStyle.danger)\n    async def lower(self, i, b): await self._guess(i, False)"
  },
  {
    "num": 42,
    "id": "dc_game_guess_num",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #13 — خمن الرقم السري (تلميحات أعلى/أقل)",
    "triggers": [
      "تخمين رقم ديسكورد",
      "guess number discord"
    ],
    "code": "import random\n\nclass GuessGame:\n    def __init__(self, low: int = 1, high: int = 100, max_tries: int = 7):\n        self.secret = random.randint(low, high)\n        self.tries = 0\n        self.max_tries = max_tries\n\n    def attempt(self, n: int) -> str:\n        self.tries += 1\n        if n == self.secret:\n            return f\"🏆 صحيح! الرقم هو **{self.secret}** (من المحاولة {self.tries})\"\n        if self.tries >= self.max_tries:\n            return f\"💀 خلصت المحاولات! الرقم كان **{self.secret}**\"\n        hint = \"أكبر ⬆️\" if n < self.secret else \"أصغر ⬇️\"\n        return f\"خطأ! جرب رقم {hint} | متبقي: {self.max_tries - self.tries}\""
  },
  {
    "num": 43,
    "id": "dc_game_russian",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #14 — روليت الحظ الجماعي (زر تمرير الدور)",
    "triggers": [
      "روليت بارتي ديسكورد",
      "party roulette discord"
    ],
    "code": "import random\nimport discord\n\nclass PartyRouletteView(discord.ui.View):\n    def __init__(self):\n        super().__init__(timeout=120)\n        self.chamber = random.randint(1, 6)\n        self.shot = 0\n\n    @discord.ui.button(label=\"اضغط الزر 🎲\", style=discord.ButtonStyle.danger)\n    async def pull(self, interaction: discord.Interaction, button: discord.ui.Button):\n        self.shot += 1\n        if self.shot == self.chamber:\n            button.disabled = True\n            await interaction.response.edit_message(content=f\"💥 بوووم! {interaction.user.mention} طلع من الجولة!\", view=self)\n        else:\n            await interaction.response.edit_message(content=f\"😅 سلمت يا {interaction.user.mention}! ({self.shot}/6)\", view=self)"
  },
  {
    "num": 44,
    "id": "dc_game_duel",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #15 — مبارزة RPG بالدور (هجوم / شفاء / دفاع)",
    "triggers": [
      "مبارزه rpg ديسكورد",
      "duel turn based discord"
    ],
    "code": "import random\nimport discord\n\nclass DuelView(discord.ui.View):\n    def __init__(self, p1: discord.Member, p2: discord.Member):\n        super().__init__(timeout=180)\n        self.p1, self.p2 = p1, p2\n        self.hp = {p1.id: 100, p2.id: 100}\n        self.turn = p1\n\n    async def _act(self, interaction: discord.Interaction, mode: str):\n        if interaction.user.id != self.turn.id:\n            return await interaction.response.send_message(\"مو دورك!\", ephemeral=True)\n        other = self.p2 if self.turn.id == self.p1.id else self.p1\n        if mode == \"atk\":\n            dmg = random.randint(14, 28)\n            self.hp[other.id] = max(0, self.hp[other.id] - dmg)\n            log = f\"⚔️ {self.turn.mention} ضرب {other.mention} بـ **{dmg}** ضرر!\"\n        else:\n            heal = random.randint(12, 22)\n            self.hp[self.turn.id] = min(100, self.hp[self.turn.id] + heal)\n            log = f\"💚 {self.turn.mention} استعاد **{heal}** صحة!\"\n\n        if self.hp[other.id] <= 0:\n            for c in self.children: c.disabled = True\n            return await interaction.response.edit_message(content=f\"{log}\\n🏆 الفائز: {self.turn.mention}!\", view=self)\n        self.turn = other\n        status = f\"\\n❤️ {self.p1.display_name}: {self.hp[self.p1.id]} | {self.p2.display_name}: {self.hp[self.p2.id]}\\nدور: {self.turn.mention}\"\n        await interaction.response.edit_message(content=log + status, view=self)\n\n    @discord.ui.button(label=\"هجوم ⚔️\", style=discord.ButtonStyle.danger)\n    async def attack(self, i, b): await self._act(i, \"atk\")\n    @discord.ui.button(label=\"شفاء 💚\", style=discord.ButtonStyle.success)\n    async def heal(self, i, b): await self._act(i, \"heal\")"
  },
  {
    "num": 45,
    "id": "dc_game_flags",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #16 — خمن الدولة من العلم (أزرار اختيار)",
    "triggers": [
      "تخمين علم ديسكورد",
      "guess flag discord"
    ],
    "code": "import random\n\nFLAGS = [\n    (\"🇮🇶\", \"العراق\", [\"العراق\", \"الأردن\", \"سوريا\", \"مصر\"]),\n    (\"🇯🇵\", \"اليابان\", [\"كوريا\", \"اليابان\", \"الصين\", \"فيتنام\"]),\n    (\"🇧🇷\", \"البرازيل\", [\"الأرجنتين\", \"البرازيل\", \"كولومبيا\", \"تشيلي\"]),\n    (\"🇫🇷\", \"فرنسا\", [\"إيطاليا\", \"فرنسا\", \"هولندا\", \"روسيا\"]),\n]\n\ndef pick_flag():\n    return random.choice(FLAGS)"
  },
  {
    "num": 46,
    "id": "dc_game_emoji_movie",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #17 — خمن اللعبة أو الفيلم من الإيموجي",
    "triggers": [
      "تخمين من ايموجي ديسكورد",
      "emoji quiz discord"
    ],
    "code": "import random\n\nPUZZLES = [\n    (\"⛏️🧱💎\", \"minecraft\"),\n    (\"🚗💥🏙️\", \"gta\"),\n    (\"⚽🏟️🏆\", \"fifa\"),\n    (\"🚢🧊❤️\", \"titanic\"),\n    (\"🦇🌃🃏\", \"batman\"),\n]\n\ndef get_emoji_puzzle() -> tuple[str, str]:\n    return random.choice(PUZZLES)"
  },
  {
    "num": 47,
    "id": "dc_game_who_said",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #18 — لعبة «من قال هذه المقولة؟»",
    "triggers": [
      "من قالها ديسكورد",
      "quote guess discord"
    ],
    "code": "import random\n\nQUOTES = [\n    (\"I'll be back\", \"Terminator\"),\n    (\"With great power comes great responsibility\", \"Spider-Man\"),\n    (\"Stay hungry, stay foolish\", \"Steve Jobs\"),\n]\n\ndef random_quote() -> tuple[str, str]:\n    return random.choice(QUOTES)"
  },
  {
    "num": 48,
    "id": "dc_game_truth_dare",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #19 — صراحة أو جرأة (أزرار اختيار ممتعة)",
    "triggers": [
      "صراحه او جراه ديسكورد",
      "truth or dare discord"
    ],
    "code": "import random\nimport discord\n\nTRUTHS = [\"شنو أول لغة برمجة تعلمتها؟\", \"أكثر لعبة ضيعت بيها وقت؟\", \"أكثر خطأ برمجي طول معك؟\"]\nDARES = [\"غير حالتك لمدة ساعة لجملة تحفيزية!\", \"امدح آخر شخص تكلم بالشات!\", \"اكتب جملة بالمعكوس!\"]\n\nclass TruthDareView(discord.ui.View):\n    def __init__(self):\n        super().__init__(timeout=120)\n\n    @discord.ui.button(label=\"صراحة 🤔\", style=discord.ButtonStyle.primary)\n    async def truth(self, i: discord.Interaction, b):\n        await i.response.send_message(f\"**صراحة لـ {i.user.mention}:** {random.choice(TRUTHS)}\")\n\n    @discord.ui.button(label=\"جرأة 🔥\", style=discord.ButtonStyle.danger)\n    async def dare(self, i: discord.Interaction, b):\n        await i.response.send_message(f\"**جرأة لـ {i.user.mention}:** {random.choice(DARES)}\")"
  },
  {
    "num": 49,
    "id": "dc_game_mafia",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #20 — لوبي مافيا مصغر (انضمام + توزيع أدوار بالخاص)",
    "triggers": [
      "مافيا ديسكورد",
      "mafia lobby discord.py"
    ],
    "code": "import random\nimport discord\n\nclass MafiaLobby(discord.ui.View):\n    def __init__(self, host_id: int):\n        super().__init__(timeout=180)\n        self.host_id = host_id\n        self.players: dict[int, discord.Member] = {}\n\n    @discord.ui.button(label=\"انضمام (0)\", style=discord.ButtonStyle.success)\n    async def join(self, interaction: discord.Interaction, button: discord.ui.Button):\n        self.players[interaction.user.id] = interaction.user\n        button.label = f\"انضمام ({len(self.players)})\"\n        await interaction.response.edit_message(view=self)\n\n    @discord.ui.button(label=\"بدء وتوزيع الأدوار\", style=discord.ButtonStyle.primary)\n    async def start(self, interaction: discord.Interaction, button: discord.ui.Button):\n        if interaction.user.id != self.host_id:\n            return await interaction.response.send_message(\"المضيف فقط يبدأ اللعبة.\", ephemeral=True)\n        plist = list(self.players.values())\n        if len(plist) < 4:\n            return await interaction.response.send_message(\"تحتاج 4 لاعبين على الأقل!\", ephemeral=True)\n        random.shuffle(plist)\n        roles = [\"مافيا 🔪\", \"دكتور 🩺\", \"محقق 🕵️\"] + [\"مواطن 👤\"] * (len(plist) - 3)\n        for member, role in zip(plist, roles):\n            try:\n                await member.send(f\"دورك في لعبة المافيا: **{role}**\")\n            except discord.Forbidden:\n                pass\n        for c in self.children: c.disabled = True\n        await interaction.response.edit_message(content=f\"🌙 بدأت المافيا بـ {len(plist)} لاعبين! تفقدوا الخاص.\", view=self)"
  },
  {
    "num": 50,
    "id": "dc_game_mines",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #21 — حقل الألغام 4×4 (كشف آمن وسحب الربح)",
    "triggers": [
      "الغام ديسكورد",
      "mines 4x4 discord.py"
    ],
    "code": "import random\nimport discord\n\nclass MinesView(discord.ui.View):\n    def __init__(self, user_id: int, mine_count: int = 3):\n        super().__init__(timeout=120)\n        self.user_id = user_id\n        self.mines = set(random.sample(range(16), mine_count))\n        self.safe_hits = 0\n        for idx in range(16):\n            b = discord.ui.Button(label=\"⬜\", style=discord.ButtonStyle.secondary, row=idx // 4)\n            b.callback = self._click(idx, b)\n            self.add_item(b)\n\n    def _click(self, idx: int, btn: discord.ui.Button):\n        async def cb(interaction: discord.Interaction):\n            if interaction.user.id != self.user_id: return\n            btn.disabled = True\n            if idx in self.mines:\n                btn.label = \"💣\"\n                btn.style = discord.ButtonStyle.danger\n                for c in self.children: c.disabled = True\n                return await interaction.response.edit_message(content=f\"💥 دست لغم! نقاطك: **{self.safe_hits}**\", view=self)\n            btn.label = \"💎\"\n            btn.style = discord.ButtonStyle.success\n            self.safe_hits += 1\n            await interaction.response.edit_message(content=f\"✨ آمن! عدد الجواهر: **{self.safe_hits}**\", view=self)\n        return cb"
  },
  {
    "num": 51,
    "id": "dc_game_memory_pair",
    "cat": "games",
    "catLabel": "ألعاب الشات والميني قيمز في ديسكورد (22)",
    "lang": "python",
    "title": "لعبة شات #22 — لعبة تطابق الذاكرة بأزرار 4×3",
    "triggers": [
      "ذاكره ديسكورد",
      "memory match discord.py"
    ],
    "code": "import random\nimport discord\n\nclass MemoryView(discord.ui.View):\n    def __init__(self, user_id: int):\n        super().__init__(timeout=120)\n        self.user_id = user_id\n        icons = [\"🔥\", \"⚡\", \"🎮\", \"🚀\", \"💎\", \"🎯\"] * 2\n        random.shuffle(icons)\n        self.icons = icons\n        self.open_idx: list[int] = []\n        self.matched: set[int] = set()\n        for idx in range(12):\n            b = discord.ui.Button(label=\"❓\", style=discord.ButtonStyle.secondary, row=idx // 4)\n            b.callback = self._flip(idx, b)\n            self.add_item(b)\n\n    def _flip(self, idx: int, btn: discord.ui.Button):\n        async def cb(interaction: discord.Interaction):\n            if interaction.user.id != self.user_id or idx in self.matched or idx in self.open_idx:\n                return\n            self.open_idx.append(idx)\n            btn.label = self.icons[idx]\n            if len(self.open_idx) == 2:\n                a, b_i = self.open_idx\n                if self.icons[a] == self.icons[b_i]:\n                    self.matched.update([a, b_i])\n                    self.children[a].disabled = True\n                    self.children[b_i].disabled = True\n                    self.children[a].style = discord.ButtonStyle.success\n                    self.children[b_i].style = discord.ButtonStyle.success\n                else:\n                    self.children[a].label = \"❓\"\n                    self.children[b_i].label = \"❓\"\n                self.open_idx.clear()\n            msg = \"🏆 كملت كل الأزواج!\" if len(self.matched) == 12 else f\"الأزواج المطابقة: **{len(self.matched)//2}/6**\"\n            await interaction.response.edit_message(content=msg, view=self)\n        return cb"
  },
  {
    "num": 52,
    "id": "dc_sys_full_all_in_one",
    "cat": "system",
    "catLabel": "بوت السيستم الكامل ولوحة التحكم والحماية (10)",
    "lang": "python",
    "title": "Discord.py 2.x: بوت سيستم شامل جاهز (ترحيب + حماية + رولات + أوامر سيرفر + أوامر إدارة)",
    "triggers": [
      "بوت سيستم كامل ديسكورد",
      "all in one discord bot",
      "نظام سيرفر كامل"
    ],
    "code": "import os\nimport re\nimport discord\nfrom discord import app_commands\nfrom discord.ext import commands\nfrom dotenv import load_dotenv\n\nload_dotenv()\nLINK_RE = re.compile(r\"discord\\.gg/\\S+\", re.I)\n\nintents = discord.Intents.default()\nintents.message_content = True\nintents.members = True\nbot = commands.Bot(command_prefix=\"!\", intents=intents)\n\n@bot.event\nasync def on_ready():\n    await bot.tree.sync()\n    print(f\"NOX System Bot Online: {bot.user}\")\n\n@bot.event\nasync def on_member_join(member: discord.Member):\n    role = discord.utils.get(member.guild.roles, name=\"Member\")\n    if role:\n        await member.add_roles(role)\n    ch = discord.utils.get(member.guild.text_channels, name=\"welcome\")\n    if ch:\n        await ch.send(f\"أهلاً {member.mention}! منور **{member.guild.name}**.\")\n\n@bot.event\nasync def on_message(message: discord.Message):\n    if message.author.bot or not message.guild:\n        return\n    if not message.author.guild_permissions.manage_messages and LINK_RE.search(message.content):\n        await message.delete()\n        await message.channel.send(f\"{message.author.mention} يمنع نشر الدعوات.\", delete_after=4)\n        return\n    await bot.process_commands(message)\n\n@bot.tree.command(name=\"serverinfo\", description=\"معلومات السيرفر\")\nasync def serverinfo(interaction: discord.Interaction):\n    g = interaction.guild\n    e = discord.Embed(title=g.name, color=discord.Color.blue())\n    e.add_field(name=\"الأعضاء\", value=str(g.member_count))\n    e.add_field(name=\"الرومات\", value=str(len(g.channels)))\n    e.add_field(name=\"الرتب\", value=str(len(g.roles)))\n    await interaction.response.send_message(embed=e)\n\n@bot.tree.command(name=\"lock\", description=\"قفل الروم الحالي\")\n@app_commands.checks.has_permissions(manage_channels=True)\nasync def lock(interaction: discord.Interaction):\n    await interaction.channel.set_permissions(interaction.guild.default_role, send_messages=False)\n    await interaction.response.send_message(\"🔒 تم قفل الروم.\")\n\n@bot.tree.command(name=\"unlock\", description=\"فتح الروم الحالي\")\n@app_commands.checks.has_permissions(manage_channels=True)\nasync def unlock(interaction: discord.Interaction):\n    await interaction.channel.set_permissions(interaction.guild.default_role, send_messages=True)\n    await interaction.response.send_message(\"🔓 تم فتح الروم.\")\n\n# bot.run(os.getenv(\"DISCORD_TOKEN\"))"
  },
  {
    "num": 53,
    "id": "dc_sys_dashboard_html",
    "cat": "system",
    "catLabel": "بوت السيستم الكامل ولوحة التحكم والحماية (10)",
    "lang": "html",
    "title": "Web UI RTL: لوحة تحكم بوت ديسكورد (إحصائيات + تفعيل الأنظمة + مرسل Embed)",
    "triggers": [
      "لوحه تحكم بوت ديسكورد",
      "discord bot dashboard html",
      "داشبورد بوت"
    ],
    "code": "<!DOCTYPE html>\n<html lang=\"ar\" dir=\"rtl\"><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>لوحة تحكم NOX Bot</title>\n<style>\n  *{box-sizing:border-box;font-family:system-ui,sans-serif;margin:0}\n  body{background:#0b1120;color:#e2e8f0;padding:20px;max-width:1000px;margin:auto}\n  .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin:16px 0}\n  .card{background:#111827;border:1px solid #1f2937;border-radius:14px;padding:16px}\n  .card b{font-size:24px;color:#38bdf8;display:block;margin-top:4px}\n  .row{display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #1f2937}\n  input,textarea{width:100%;padding:10px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#fff;margin-top:8px}\n  button{padding:10px 18px;border:0;border-radius:10px;background:#3b82f6;color:#fff;font-weight:700;cursor:pointer;margin-top:10px}\n</style></head><body>\n  <h2>لوحة تحكم NOX Discord Bot</h2>\n  <div class=\"stats\">\n    <div class=\"card\">السيرفرات<b>24</b></div>\n    <div class=\"card\">الأعضاء<b>18,450</b></div>\n    <div class=\"card\">التذاكر المفتوحة<b>7</b></div>\n    <div class=\"card\">الاستجابة<b>42ms</b></div>\n  </div>\n  <div class=\"card\" style=\"margin-bottom:14px\">\n    <h3>إعدادات الأنظمة</h3>\n    <div class=\"row\"><span>الحماية التلقائية (AutoMod)</span><input type=\"checkbox\" checked style=\"width:auto\"></div>\n    <div class=\"row\"><span>الترحيب والرتبة التلقائية</span><input type=\"checkbox\" checked style=\"width:auto\"></div>\n    <div class=\"row\"><span>نظام المستويات و XP</span><input type=\"checkbox\" style=\"width:auto\"></div>\n    <div class=\"row\"><span>حماية Anti-Nuke</span><input type=\"checkbox\" checked style=\"width:auto\"></div>\n  </div>\n  <div class=\"card\">\n    <h3>إرسال رسالة Embed</h3>\n    <input id=\"et\" placeholder=\"عنوان الرسالة\">\n    <textarea id=\"eb\" rows=\"3\" placeholder=\"محتوى الرسالة...\"></textarea>\n    <button onclick=\"alert('تم تجهيز الإرسال: ' + et.value)\">إرسال عبر البوت</button>\n  </div>\n</body></html>"
  },
  {
    "num": 54,
    "id": "dc_sys_backup_restore",
    "cat": "system",
    "catLabel": "بوت السيستم الكامل ولوحة التحكم والحماية (10)",
    "lang": "python",
    "title": "Discord.py 2.x: نسخ احتياطي لهيكل السيرفر (الرتب + الأقسام + الرومات) كـ JSON",
    "triggers": [
      "نسخ احتياطي سيرفر ديسكورد",
      "server backup json discord.py"
    ],
    "code": "import json\nimport discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nclass BackupCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n\n    @app_commands.command(name=\"backup-server\", description=\"حفظ نسخة احتياطية لهيكل السيرفر بصيغة JSON\")\n    @app_commands.checks.has_permissions(administrator=True)\n    async def backup_server(self, interaction: discord.Interaction):\n        g = interaction.guild\n        data = {\n            \"name\": g.name,\n            \"roles\": [{\"name\": r.name, \"color\": r.color.value, \"hoist\": r.hoist} for r in g.roles if not r.is_default()],\n            \"categories\": [\n                {\"name\": c.name, \"channels\": [ch.name for ch in c.channels]}\n                for c in g.categories\n            ],\n        }\n        path = f\"backup_{g.id}.json\"\n        with open(path, \"w\", encoding=\"utf-8\") as f:\n            json.dump(data, f, ensure_ascii=False, indent=2)\n        await interaction.response.send_message(\"تم إنشاء النسخة الاحتياطية!\", file=discord.File(path), ephemeral=True)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(BackupCog(bot))"
  },
  {
    "num": 55,
    "id": "dc_sys_sticky_msg",
    "cat": "system",
    "catLabel": "بوت السيستم الكامل ولوحة التحكم والحماية (10)",
    "lang": "python",
    "title": "Discord.py 2.x: رسالة Sticky تبقى دائماً بأسفل الشات",
    "triggers": [
      "رساله مثبته متحركه",
      "sticky message discord.py"
    ],
    "code": "import discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nclass StickyCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.sticky: dict[int, tuple[str, int | None]] = {}\n\n    @app_commands.command(name=\"sticky\", description=\"تثبيت رسالة تبقى دائماً أسفل الروم\")\n    @app_commands.checks.has_permissions(manage_messages=True)\n    async def sticky(self, interaction: discord.Interaction, text: str):\n        msg = await interaction.channel.send(f\"📌 {text}\")\n        self.sticky[interaction.channel.id] = (text, msg.id)\n        await interaction.response.send_message(\"تم تفعيل Sticky.\", ephemeral=True)\n\n    @commands.Cog.listener()\n    async def on_message(self, message: discord.Message):\n        if message.author.bot or message.channel.id not in self.sticky:\n            return\n        text, old_id = self.sticky[message.channel.id]\n        if old_id:\n            try:\n                old = await message.channel.fetch_message(old_id)\n                await old.delete()\n            except Exception:\n                pass\n        new_msg = await message.channel.send(f\"📌 {text}\")\n        self.sticky[message.channel.id] = (text, new_msg.id)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(StickyCog(bot))"
  },
  {
    "num": 56,
    "id": "dc_sys_auto_responder",
    "cat": "system",
    "catLabel": "بوت السيستم الكامل ولوحة التحكم والحماية (10)",
    "lang": "python",
    "title": "Discord.py 2.x: ردود تلقائية مخصصة محفوظة في SQLite",
    "triggers": [
      "رد تلقايي ديسكورد",
      "auto responder sqlite discord.py"
    ],
    "code": "import sqlite3\nimport discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nDB = \"auto_reply.db\"\nwith sqlite3.connect(DB) as c:\n    c.execute(\"CREATE TABLE IF NOT EXISTS replies (guild_id INTEGER, trigger TEXT, response TEXT, PRIMARY KEY (guild_id, trigger))\")\n\nclass AutoResponderCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n\n    @app_commands.command(name=\"autoreply-add\", description=\"إضافة رد تلقائي\")\n    @app_commands.checks.has_permissions(manage_guild=True)\n    async def add(self, interaction: discord.Interaction, trigger: str, response: str):\n        with sqlite3.connect(DB) as c:\n            c.execute(\"INSERT OR REPLACE INTO replies VALUES (?, ?, ?)\", (interaction.guild.id, trigger.lower(), response))\n        await interaction.response.send_message(f\"تم الحفظ: `{trigger}` → `{response}`\")\n\n    @commands.Cog.listener()\n    async def on_message(self, message: discord.Message):\n        if message.author.bot or not message.guild:\n            return\n        with sqlite3.connect(DB) as c:\n            row = c.execute(\"SELECT response FROM replies WHERE guild_id=? AND trigger=?\", (message.guild.id, message.content.lower().strip())).fetchone()\n        if row:\n            await message.reply(row[0], mention_author=False)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(AutoResponderCog(bot))"
  },
  {
    "num": 57,
    "id": "dc_sys_afk",
    "cat": "system",
    "catLabel": "بوت السيستم الكامل ولوحة التحكم والحماية (10)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام AFK مع رد تلقائي عند المنشن وإزالة تلقائية عند العودة",
    "triggers": [
      "نظام afk ديسكورد",
      "afk command discord.py"
    ],
    "code": "import time\nimport discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nclass AFKCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.afk: dict[int, tuple[str, float]] = {}\n\n    @app_commands.command(name=\"afk\", description=\"تفعيل وضع الغياب\")\n    async def afk(self, interaction: discord.Interaction, reason: str = \"مشغول حالياً\"):\n        self.afk[interaction.user.id] = (reason, time.time())\n        await interaction.response.send_message(f\"💤 {interaction.user.mention} وضع AFK: **{reason}**\")\n\n    @commands.Cog.listener()\n    async def on_message(self, message: discord.Message):\n        if message.author.bot:\n            return\n        if message.author.id in self.afk:\n            self.afk.pop(message.author.id)\n            await message.channel.send(f\"أهلاً بعودتك {message.author.mention}! تم إلغاء AFK.\", delete_after=6)\n        for u in message.mentions:\n            if u.id in self.afk:\n                reason, ts = self.afk[u.id]\n                mins = int((time.time() - ts) // 60)\n                await message.reply(f\"💤 **{u.display_name}** في وضع AFK منذ {mins} دقيقة: {reason}\", delete_after=8)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(AFKCog(bot))"
  },
  {
    "num": 58,
    "id": "dc_sys_snipe",
    "cat": "system",
    "catLabel": "بوت السيستم الكامل ولوحة التحكم والحماية (10)",
    "lang": "python",
    "title": "Discord.py 2.x: أمر Snipe و EditSnipe لاسترجاع آخر رسالة محذوفة/معدلة",
    "triggers": [
      "سنايب ديسكورد",
      "snipe editsnipe discord.py"
    ],
    "code": "import discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nclass SnipeCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.deleted: dict[int, tuple[str, str]] = {}\n        self.edited: dict[int, tuple[str, str, str]] = {}\n\n    @commands.Cog.listener()\n    async def on_message_delete(self, message: discord.Message):\n        if not message.author.bot and message.content:\n            self.deleted[message.channel.id] = (str(message.author), message.content)\n\n    @commands.Cog.listener()\n    async def on_message_edit(self, before: discord.Message, after: discord.Message):\n        if not before.author.bot and before.content != after.content:\n            self.edited[before.channel.id] = (str(before.author), before.content, after.content)\n\n    @app_commands.command(name=\"snipe\", description=\"عرض آخر رسالة محذوفة بالروم\")\n    async def snipe(self, interaction: discord.Interaction):\n        item = self.deleted.get(interaction.channel.id)\n        if not item:\n            return await interaction.response.send_message(\"ماكو رسالة محذوفة مسجلة.\", ephemeral=True)\n        await interaction.response.send_message(embed=discord.Embed(title=f\"🗑️ {item[0]}\", description=item[1], color=discord.Color.red()))\n\n    @app_commands.command(name=\"editsnipe\", description=\"عرض آخر رسالة معدلة بالروم\")\n    async def editsnipe(self, interaction: discord.Interaction):\n        item = self.edited.get(interaction.channel.id)\n        if not item:\n            return await interaction.response.send_message(\"ماكو رسالة معدلة مسجلة.\", ephemeral=True)\n        e = discord.Embed(title=f\"✏️ {item[0]}\", color=discord.Color.orange())\n        e.add_field(name=\"قبل\", value=item[1][:500], inline=False)\n        e.add_field(name=\"بعد\", value=item[2][:500], inline=False)\n        await interaction.response.send_message(embed=e)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(SnipeCog(bot))"
  },
  {
    "num": 59,
    "id": "dc_sys_starboard",
    "cat": "system",
    "catLabel": "بوت السيستم الكامل ولوحة التحكم والحماية (10)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام Starboard لنشر أفضل الرسائل المميزة بنجوم ⭐",
    "triggers": [
      "ستاربورد ديسكورد",
      "starboard discord.py"
    ],
    "code": "import discord\nfrom discord.ext import commands\n\nSTAR_THRESHOLD = 3\nSTAR_CHANNEL_NAME = \"starboard\"\n\nclass StarboardCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.posted: set[int] = set()\n\n    @commands.Cog.listener()\n    async def on_raw_reaction_add(self, payload: discord.RawReactionActionEvent):\n        if str(payload.emoji) != \"⭐\" or payload.message_id in self.posted:\n            return\n        ch = self.bot.get_channel(payload.channel_id)\n        if not ch:\n            return\n        msg = await ch.fetch_message(payload.message_id)\n        stars = sum(r.count for r in msg.reactions if str(r.emoji) == \"⭐\")\n        if stars >= STAR_THRESHOLD:\n            board = discord.utils.get(msg.guild.text_channels, name=STAR_CHANNEL_NAME)\n            if not board:\n                return\n            self.posted.add(msg.id)\n            e = discord.Embed(description=msg.content, color=discord.Color.gold())\n            e.set_author(name=str(msg.author), icon_url=msg.author.display_avatar.url)\n            e.add_field(name=\"المصدر\", value=f\"[اذهب للرسالة]({msg.jump_url})\")\n            await board.send(content=f\"⭐ **{stars}** | {ch.mention}\", embed=e)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(StarboardCog(bot))"
  },
  {
    "num": 60,
    "id": "dc_sys_anti_nuke",
    "cat": "system",
    "catLabel": "بوت السيستم الكامل ولوحة التحكم والحماية (10)",
    "lang": "python",
    "title": "Discord.py 2.x: حماية Anti-Nuke ترصد حذف الرومات/الرتب المتكرر وتسحب الصلاحيات",
    "triggers": [
      "حمايه ضد النيوك",
      "anti nuke discord.py",
      "حمايه السيرفر من التخريب"
    ],
    "code": "import time\nfrom collections import defaultdict, deque\nimport discord\nfrom discord.ext import commands\n\nclass AntiNukeCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n        self.events: dict[int, deque] = defaultdict(lambda: deque(maxlen=4))\n\n    async def _check_actor(self, guild: discord.Guild, action: discord.AuditLogAction):\n        async for entry in guild.audit_logs(limit=1, action=action):\n            actor = entry.user\n            if not actor or actor.id == guild.owner_id or actor.id == self.bot.user.id:\n                return\n            dq = self.events[actor.id]\n            now = time.monotonic()\n            dq.append(now)\n            if len(dq) >= 3 and (now - dq[0]) < 12:\n                member = guild.get_member(actor.id)\n                if member:\n                    try:\n                        await member.ban(reason=\"Anti-Nuke: Mass deletion detected\")\n                    except discord.Forbidden:\n                        pass\n                dq.clear()\n\n    @commands.Cog.listener()\n    async def on_guild_channel_delete(self, channel: discord.abc.GuildChannel):\n        await self._check_actor(channel.guild, discord.AuditLogAction.channel_delete)\n\n    @commands.Cog.listener()\n    async def on_guild_role_delete(self, role: discord.Role):\n        await self._check_actor(role.guild, discord.AuditLogAction.role_delete)\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(AntiNukeCog(bot))"
  },
  {
    "num": 61,
    "id": "dc_sys_clan_teams",
    "cat": "system",
    "catLabel": "بوت السيستم الكامل ولوحة التحكم والحماية (10)",
    "lang": "python",
    "title": "Discord.py 2.x: نظام كلانات/فرق كامل بـ SQLite (إنشاء + انضمام + قائمة)",
    "triggers": [
      "نظام كلانات ديسكورد",
      "clans teams sqlite discord.py"
    ],
    "code": "import sqlite3\nimport discord\nfrom discord import app_commands\nfrom discord.ext import commands\n\nDB = \"clans.db\"\nwith sqlite3.connect(DB) as c:\n    c.execute(\"CREATE TABLE IF NOT EXISTS clans (name TEXT PRIMARY KEY, owner_id INTEGER, guild_id INTEGER)\")\n    c.execute(\"CREATE TABLE IF NOT EXISTS members (user_id INTEGER PRIMARY KEY, clan_name TEXT)\")\n\nclass ClanCog(commands.Cog):\n    def __init__(self, bot: commands.Bot):\n        self.bot = bot\n\n    @app_commands.command(name=\"clan-create\", description=\"إنشاء كلان جديد\")\n    async def create(self, interaction: discord.Interaction, name: str):\n        with sqlite3.connect(DB) as c:\n            try:\n                c.execute(\"INSERT INTO clans VALUES (?, ?, ?)\", (name, interaction.user.id, interaction.guild.id))\n                c.execute(\"INSERT OR REPLACE INTO members VALUES (?, ?)\", (interaction.user.id, name))\n            except sqlite3.IntegrityError:\n                return await interaction.response.send_message(\"اسم الكلان مستخدم بالفعل.\", ephemeral=True)\n        await interaction.response.send_message(f\"🛡️ تم إنشاء كلان **{name}** بقيادة {interaction.user.mention}!\")\n\n    @app_commands.command(name=\"clan-join\", description=\"الانضمام إلى كلان\")\n    async def join(self, interaction: discord.Interaction, name: str):\n        with sqlite3.connect(DB) as c:\n            exists = c.execute(\"SELECT 1 FROM clans WHERE name=? AND guild_id=?\", (name, interaction.guild.id)).fetchone()\n            if not exists:\n                return await interaction.response.send_message(\"الكلان غير موجود.\", ephemeral=True)\n            c.execute(\"INSERT OR REPLACE INTO members VALUES (?, ?)\", (interaction.user.id, name))\n        await interaction.response.send_message(f\"✅ انضممت إلى كلان **{name}**!\")\n\nasync def setup(bot: commands.Bot):\n    await bot.add_cog(ClanCog(bot))"
  },
  {
    "num": 62,
    "id": "tg_admin_broadcast",
    "cat": "telegram",
    "catLabel": "بوتات Telegram الاحترافية (10)",
    "lang": "python",
    "title": "Telegram Bot: لوحة أدمن + قاعدة بيانات مستخدمين + إذاعة Broadcast + إحصائيات",
    "triggers": [
      "اذاعه تليجرام",
      "telegram broadcast admin",
      "لوحه ادمن تليجرام"
    ],
    "code": "import sqlite3\nimport asyncio\nfrom telegram import Update\nfrom telegram.ext import Application, CommandHandler, ContextTypes\n\nADMIN_ID = 123456789\nDB = \"tg_users.db\"\n\nwith sqlite3.connect(DB) as c:\n    c.execute(\"CREATE TABLE IF NOT EXISTS users (user_id INTEGER PRIMARY KEY, username TEXT, joined_at DATETIME DEFAULT CURRENT_TIMESTAMP)\")\n\nasync def start(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    u = update.effective_user\n    with sqlite3.connect(DB) as c:\n        c.execute(\"INSERT OR IGNORE INTO users (user_id, username) VALUES (?, ?)\", (u.id, u.username or \"\"))\n    await update.message.reply_text(\"أهلاً بك! تم تسجيلك في البوت.\")\n\nasync def stats(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    if update.effective_user.id != ADMIN_ID:\n        return\n    with sqlite3.connect(DB) as c:\n        total = c.execute(\"SELECT COUNT(*) FROM users\").fetchone()[0]\n    await update.message.reply_text(f\"إجمالي المستخدمين: **{total}**\")\n\nasync def broadcast(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    if update.effective_user.id != ADMIN_ID:\n        return\n    text = \" \".join(context.args)\n    if not text:\n        return await update.message.reply_text(\"الاستخدام: /broadcast نص الرسالة\")\n    with sqlite3.connect(DB) as c:\n        uids = [r[0] for r in c.execute(\"SELECT user_id FROM users\").fetchall()]\n    ok, fail = 0, 0\n    for uid in uids:\n        try:\n            await context.bot.send_message(uid, text)\n            ok += 1\n        except Exception:\n            fail += 1\n        await asyncio.sleep(0.05)\n    await update.message.reply_text(f\"تم الإرسال: {ok} نجح | {fail} فشل\")"
  },
  {
    "num": 63,
    "id": "tg_force_sub",
    "cat": "telegram",
    "catLabel": "بوتات Telegram الاحترافية (10)",
    "lang": "python",
    "title": "Telegram Bot: بوابة اشتراك إجباري بقناة قبل استخدام البوت",
    "triggers": [
      "اشتراك اجباري تليجرام",
      "force subscribe telegram"
    ],
    "code": "from telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup\nfrom telegram.ext import ContextTypes\n\nREQUIRED_CHANNEL = \"@your_channel_username\"\n\nasync def is_subscribed(bot, user_id: int) -> bool:\n    try:\n        member = await bot.get_chat_member(REQUIRED_CHANNEL, user_id)\n        return member.status in (\"member\", \"administrator\", \"creator\")\n    except Exception:\n        return False\n\nasync def check_gate(update: Update, context: ContextTypes.DEFAULT_TYPE) -> bool:\n    if await is_subscribed(context.bot, update.effective_user.id):\n        return True\n    kb = [[InlineKeyboardButton(\"اشترك بالقناة أولاً\", url=f\"https://t.me/{REQUIRED_CHANNEL.lstrip('@')}\")]]\n    await update.effective_message.reply_text(\n        \"للاستمرار، اشترك بالقناة ثم أعد إرسال /start:\",\n        reply_markup=InlineKeyboardMarkup(kb),\n    )\n    return False"
  },
  {
    "num": 64,
    "id": "tg_support_relay",
    "cat": "telegram",
    "catLabel": "بوتات Telegram الاحترافية (10)",
    "lang": "python",
    "title": "Telegram Bot: بوت تواصل ودعم (يحوّل رسائل المستخدمين لقروب الإدارة والرد عليهم)",
    "triggers": [
      "بوت تواصل تليجرام",
      "support relay telegram"
    ],
    "code": "from telegram import Update\nfrom telegram.ext import ContextTypes\n\nADMIN_GROUP_ID = -1001234567890\nRELAY_MAP: dict[int, int] = {}\n\nasync def handle_user_msg(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    msg = update.effective_message\n    if msg.chat.type != \"private\":\n        return\n    fwd = await msg.forward(ADMIN_GROUP_ID)\n    RELAY_MAP[fwd.message_id] = msg.from_user.id\n    await msg.reply_text(\"تم استلام رسالتك وسيتم الرد عليك قريباً.\")\n\nasync def handle_admin_reply(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    msg = update.effective_message\n    if msg.chat.id != ADMIN_GROUP_ID or not msg.reply_to_message:\n        return\n    target_uid = RELAY_MAP.get(msg.reply_to_message.message_id)\n    if target_uid:\n        await msg.copy(chat_id=target_uid)\n        await msg.reply_text(\"✅ تم إرسال الرد للمستخدم.\")"
  },
  {
    "num": 65,
    "id": "tg_shop_sqlite",
    "cat": "telegram",
    "catLabel": "بوتات Telegram الاحترافية (10)",
    "lang": "python",
    "title": "Telegram Bot: متجر رقمي مع SQLite (منتجات + طلبات + حالة الطلب)",
    "triggers": [
      "متجر تليجرام sqlite",
      "telegram shop db"
    ],
    "code": "import sqlite3\nfrom telegram import Update, InlineKeyboardButton, InlineKeyboardMarkup\nfrom telegram.ext import ContextTypes\n\nDB = \"shop.db\"\n\nwith sqlite3.connect(DB) as c:\n    c.execute(\"CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, price INTEGER)\")\n    c.execute(\"CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, product_id INTEGER, status TEXT DEFAULT 'pending')\")\n\nasync def catalog(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    with sqlite3.connect(DB) as c:\n        items = c.execute(\"SELECT id, name, price FROM products\").fetchall()\n    if not items:\n        return await update.message.reply_text(\"لا توجد منتجات حالياً.\")\n    kb = [[InlineKeyboardButton(f\"{n} — {p:,} د.ع\", callback_data=f\"buy:{pid}\")] for pid, n, p in items]\n    await update.message.reply_text(\"اختر المنتج للطلب:\", reply_markup=InlineKeyboardMarkup(kb))\n\nasync def handle_buy(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    q = update.callback_query\n    await q.answer()\n    pid = int(q.data.split(\":\")[1])\n    with sqlite3.connect(DB) as c:\n        cur = c.execute(\"INSERT INTO orders (user_id, product_id) VALUES (?, ?)\", (q.from_user.id, pid))\n        oid = cur.lastrowid\n    await q.edit_message_text(f\"✅ تم تسجيل طلبك رقم **#{oid}** (الحالة: pending).\")"
  },
  {
    "num": 66,
    "id": "tg_reminders",
    "cat": "telegram",
    "catLabel": "بوتات Telegram الاحترافية (10)",
    "lang": "python",
    "title": "Telegram Bot: بوت تذكيرات مجدولة باستخدام JobQueue",
    "triggers": [
      "تذكير تليجرام",
      "telegram reminder jobqueue"
    ],
    "code": "from telegram import Update\nfrom telegram.ext import ContextTypes\n\nasync def send_reminder(context: ContextTypes.DEFAULT_TYPE):\n    data = context.job.data\n    await context.bot.send_message(data[\"chat_id\"], f\"⏰ تذكير: {data['text']}\")\n\nasync def remind_cmd(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    # Usage: /remind 10 شرب الماء (minutes)\n    if len(context.args) < 2:\n        return await update.message.reply_text(\"الاستخدام: /remind <دقائق> <نص التذكير>\")\n    minutes = int(context.args[0])\n    text = \" \".join(context.args[1:])\n    context.job_queue.run_once(\n        send_reminder,\n        when=minutes * 60,\n        data={\"chat_id\": update.effective_chat.id, \"text\": text},\n    )\n    await update.message.reply_text(f\"تمام! راح أذكرك بعد {minutes} دقيقة.\")"
  },
  {
    "num": 67,
    "id": "tg_group_mod",
    "cat": "telegram",
    "catLabel": "بوتات Telegram الاحترافية (10)",
    "lang": "python",
    "title": "Telegram Bot: حماية قروبات تليجرام (مانع روابط + ترحيب + طرد/كتم)",
    "triggers": [
      "حمايه قروب تليجرام",
      "telegram group anti link"
    ],
    "code": "import re\nfrom telegram import Update, ChatPermissions\nfrom telegram.ext import ContextTypes\n\nLINK_RE = re.compile(r\"(https?://|t\\.me/|www\\.)\", re.I)\n\nasync def welcome_new(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    for m in update.message.new_chat_members:\n        await update.message.reply_text(f\"أهلاً {m.mention_html()} في القروب!\", parse_mode=\"HTML\")\n\nasync def filter_links(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    msg = update.effective_message\n    if not msg or not msg.text or not LINK_RE.search(msg.text):\n        return\n    member = await context.bot.get_chat_member(msg.chat.id, msg.from_user.id)\n    if member.status in (\"administrator\", \"creator\"):\n        return\n    await msg.delete()\n    await context.bot.restrict_chat_member(\n        msg.chat.id,\n        msg.from_user.id,\n        permissions=ChatPermissions(can_send_messages=False),\n    )\n    await msg.chat.send_message(f\"تم حذف رابط وكتم {msg.from_user.first_name}.\")"
  },
  {
    "num": 68,
    "id": "tg_inline_search",
    "cat": "telegram",
    "catLabel": "بوتات Telegram الاحترافية (10)",
    "lang": "python",
    "title": "Telegram Bot: بوت بحث Inline يعمل داخل أي محادثة",
    "triggers": [
      "بحث انلاين تليجرام",
      "telegram inline query"
    ],
    "code": "from uuid import uuid4\nfrom telegram import Update, InlineQueryResultArticle, InputTextMessageContent\nfrom telegram.ext import ContextTypes\n\nDOCS = [\n    (\"Python Asyncio\", \"دليل سريع لـ async/await في بايثون\"),\n    (\"Discord.py Cogs\", \"تقسيم البوت إلى وحدات Cogs منظمة\"),\n    (\"PostgreSQL Index\", \"تسريع الاستعلامات باستخدام CREATE INDEX\"),\n]\n\nasync def inline_search(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    q = (update.inline_query.query or \"\").lower()\n    results = []\n    for title, desc in DOCS:\n        if q in title.lower() or q in desc.lower():\n            results.append(\n                InlineQueryResultArticle(\n                    id=str(uuid4()),\n                    title=title,\n                    description=desc,\n                    input_message_content=InputTextMessageContent(f\"**{title}**\\n{desc}\"),\n                )\n            )\n    await update.inline_query.answer(results[:15], cache_time=30)"
  },
  {
    "num": 69,
    "id": "tg_form_wizard",
    "cat": "telegram",
    "catLabel": "بوتات Telegram الاحترافية (10)",
    "lang": "python",
    "title": "Telegram Bot: معالج تسجيل متعدد الخطوات (ConversationHandler + تصدير CSV)",
    "triggers": [
      "نموذج تسجيل تليجرام",
      "telegram conversationhandler csv"
    ],
    "code": "import csv\nfrom telegram import Update\nfrom telegram.ext import ConversationHandler, CommandHandler, MessageHandler, filters, ContextTypes\n\nNAME, PHONE = range(2)\n\nasync def start_form(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(\"الخطوة 1/2: اكتب اسمك الكامل:\")\n    return NAME\n\nasync def got_name(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    context.user_data[\"name\"] = update.message.text.strip()\n    await update.message.reply_text(\"الخطوة 2/2: اكتب رقم هاتفك:\")\n    return PHONE\n\nasync def got_phone(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    phone = update.message.text.strip()\n    with open(\"leads.csv\", \"a\", newline=\"\", encoding=\"utf-8\") as f:\n        csv.writer(f).writerow([update.effective_user.id, context.user_data[\"name\"], phone])\n    await update.message.reply_text(\"✅ تم حفظ تسجيلك بنجاح!\")\n    return ConversationHandler.END\n\nasync def cancel(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    await update.message.reply_text(\"تم إلغاء التسجيل.\")\n    return ConversationHandler.END\n\n# form_handler = ConversationHandler(entry_points=[CommandHandler(\"register\", start_form)], states={NAME: [MessageHandler(filters.TEXT & ~filters.COMMAND, got_name)], PHONE: [MessageHandler(filters.TEXT & ~filters.COMMAND, got_phone)]}, fallbacks=[CommandHandler(\"cancel\", cancel)])"
  },
  {
    "num": 70,
    "id": "tg_file_vault",
    "cat": "telegram",
    "catLabel": "بوتات Telegram الاحترافية (10)",
    "lang": "python",
    "title": "Telegram Bot: خزنة ملفات شخصية لحفظ والبحث عن المستندات والصور",
    "triggers": [
      "حفظ ملفات تليجرام",
      "telegram file vault"
    ],
    "code": "import sqlite3\nfrom telegram import Update\nfrom telegram.ext import ContextTypes\n\nDB = \"vault.db\"\nwith sqlite3.connect(DB) as c:\n    c.execute(\"CREATE TABLE IF NOT EXISTS files (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, file_id TEXT, name TEXT)\")\n\nasync def save_doc(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    doc = update.message.document\n    if not doc:\n        return\n    with sqlite3.connect(DB) as c:\n        c.execute(\"INSERT INTO files (user_id, file_id, name) VALUES (?, ?, ?)\", (update.effective_user.id, doc.file_id, doc.file_name or \"file\"))\n    await update.message.reply_text(f\"تم حفظ `{doc.file_name}` في خزنتك.\")\n\nasync def find_doc(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    kw = \" \".join(context.args)\n    with sqlite3.connect(DB) as c:\n        rows = c.execute(\n            \"SELECT file_id, name FROM files WHERE user_id=? AND name LIKE ? LIMIT 5\",\n            (update.effective_user.id, f\"%{kw}%\"),\n        ).fetchall()\n    if not rows:\n        return await update.message.reply_text(\"ما لقيت ملفات مطابقة.\")\n    for fid, name in rows:\n        await update.message.reply_document(fid, caption=name)"
  },
  {
    "num": 71,
    "id": "tg_referral",
    "cat": "telegram",
    "catLabel": "بوتات Telegram الاحترافية (10)",
    "lang": "python",
    "title": "Telegram Bot: نظام إحالة ودعوات مع نقاط ولوحة متصدرين",
    "triggers": [
      "نظام دعوات تليجرام",
      "telegram referral points"
    ],
    "code": "import sqlite3\nfrom telegram import Update\nfrom telegram.ext import ContextTypes\n\nDB = \"ref.db\"\nwith sqlite3.connect(DB) as c:\n    c.execute(\"CREATE TABLE IF NOT EXISTS refs (user_id INTEGER PRIMARY KEY, invited_by INTEGER, points INTEGER DEFAULT 0)\")\n\nasync def start_ref(update: Update, context: ContextTypes.DEFAULT_TYPE):\n    uid = update.effective_user.id\n    inviter = int(context.args[0]) if context.args and context.args[0].isdigit() else None\n    if inviter == uid:\n        inviter = None\n    with sqlite3.connect(DB) as c:\n        exists = c.execute(\"SELECT 1 FROM refs WHERE user_id=?\", (uid,)).fetchone()\n        if not exists:\n            c.execute(\"INSERT INTO refs (user_id, invited_by, points) VALUES (?, ?, 0)\", (uid, inviter))\n            if inviter:\n                c.execute(\"UPDATE refs SET points = points + 10 WHERE user_id=?\", (inviter,))\n        pts = c.execute(\"SELECT points FROM refs WHERE user_id=?\", (uid,)).fetchone()[0]\n    bot_user = (await context.bot.get_me()).username\n    await update.message.reply_text(f\"نقاطك: **{pts}**\\nرابط دعوتك:\\nhttps://t.me/{bot_user}?start={uid}\")"
  },
  {
    "num": 72,
    "id": "db_sqlite_pool",
    "cat": "db_backend",
    "catLabel": "قواعد البيانات والـ Backend للبوتات (10)",
    "lang": "python",
    "title": "Python SQLite Manager: وضع WAL + هجرة جداول + استعلامات آمنة",
    "triggers": [
      "sqlite wal python",
      "كلاس sqlite احترافي",
      "database helper python"
    ],
    "code": "import sqlite3\nfrom contextlib import contextmanager\nfrom pathlib import Path\n\nclass SQLiteManager:\n    def __init__(self, path: str = \"app.db\"):\n        self.path = Path(path)\n        self.path.parent.mkdir(parents=True, exist_ok=True)\n        self._configure()\n\n    def _configure(self):\n        with self.connect() as conn:\n            conn.execute(\"PRAGMA journal_mode=WAL;\")\n            conn.execute(\"PRAGMA foreign_keys=ON;\")\n            conn.execute(\"PRAGMA busy_timeout=5000;\")\n\n    @contextmanager\n    def connect(self):\n        conn = sqlite3.connect(self.path, timeout=10)\n        conn.row_factory = sqlite3.Row\n        try:\n            yield conn\n            conn.commit()\n        except Exception:\n            conn.rollback()\n            raise\n        finally:\n            conn.close()\n\n    def fetch_all(self, sql: str, params: tuple = ()) -> list[dict]:\n        with self.connect() as conn:\n            return [dict(r) for r in conn.execute(sql, params).fetchall()]\n\n    def fetch_one(self, sql: str, params: tuple = ()) -> dict | None:\n        with self.connect() as conn:\n            row = conn.execute(sql, params).fetchone()\n            return dict(row) if row else None\n\n    def execute(self, sql: str, params: tuple = ()) -> int:\n        with self.connect() as conn:\n            return conn.execute(sql, params).lastrowid"
  },
  {
    "num": 73,
    "id": "db_pg_async",
    "cat": "db_backend",
    "catLabel": "قواعد البيانات والـ Backend للبوتات (10)",
    "lang": "python",
    "title": "Python asyncpg: Pool اتصال PostgreSQL + نمط Repository آمن",
    "triggers": [
      "asyncpg postgresql",
      "بوستجرس غير متزامن بايثون",
      "postgres pool"
    ],
    "code": "import asyncpg\n\nclass PostgresRepo:\n    def __init__(self, dsn: str):\n        self.dsn = dsn\n        self.pool: asyncpg.Pool | None = None\n\n    async def start(self):\n        self.pool = await asyncpg.create_pool(self.dsn, min_size=2, max_size=10)\n        async with self.pool.acquire() as conn:\n            await conn.execute(\"\"\"\n                CREATE TABLE IF NOT EXISTS bot_users (\n                    user_id BIGINT PRIMARY KEY,\n                    guild_id BIGINT NOT NULL,\n                    coins INT NOT NULL DEFAULT 0,\n                    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()\n                );\n            \"\"\")\n\n    async def close(self):\n        if self.pool:\n            await self.pool.close()\n\n    async def add_coins(self, guild_id: int, user_id: int, delta: int) -> int:\n        async with self.pool.acquire() as conn:\n            return await conn.fetchval(\"\"\"\n                INSERT INTO bot_users (user_id, guild_id, coins)\n                VALUES ($1, $2, GREATEST(0, $3))\n                ON CONFLICT (user_id)\n                DO UPDATE SET coins = GREATEST(0, bot_users.coins + $3), updated_at = NOW()\n                RETURNING coins;\n            \"\"\", user_id, guild_id, delta)"
  },
  {
    "num": 74,
    "id": "db_redis_cache",
    "cat": "db_backend",
    "catLabel": "قواعد البيانات والـ Backend للبوتات (10)",
    "lang": "python",
    "title": "Python Redis Async: كاش Cache-Aside + Rate Limiter سريع للبوتات",
    "triggers": [
      "redis cache python",
      "كاش ريديس",
      "rate limit redis"
    ],
    "code": "import json\nimport redis.asyncio as redis\n\nclass RedisHelper:\n    def __init__(self, url: str = \"redis://localhost:6379/0\"):\n        self.client = redis.from_url(url, decode_responses=True)\n\n    async def get_json(self, key: str):\n        raw = await self.client.get(key)\n        return json.loads(raw) if raw else None\n\n    async def set_json(self, key: str, value, ttl_sec: int = 120):\n        await self.client.set(key, json.dumps(value), ex=ttl_sec)\n\n    async def allow_action(self, bucket: str, limit: int = 5, window_sec: int = 10) -> bool:\n        key = f\"rl:{bucket}\"\n        count = await self.client.incr(key)\n        if count == 1:\n            await self.client.expire(key, window_sec)\n        return count <= limit"
  },
  {
    "num": 75,
    "id": "db_sqlalchemy_bot",
    "cat": "db_backend",
    "catLabel": "قواعد البيانات والـ Backend للبوتات (10)",
    "lang": "python",
    "title": "SQLAlchemy 2.0 Async: نماذج قاعدة بيانات كاملة لبوت ديسكورد",
    "triggers": [
      "sqlalchemy bot models",
      "نماذج sqlalchemy ديسكورد"
    ],
    "code": "from datetime import datetime\nfrom sqlalchemy import BigInteger, Integer, String, DateTime, ForeignKey, func\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column\n\nclass Base(DeclarativeBase):\n    pass\n\nclass GuildConfig(Base):\n    __tablename__ = \"guild_configs\"\n    guild_id: Mapped[int] = mapped_column(BigInteger, primary_key=True)\n    prefix: Mapped[str] = mapped_column(String(8), default=\"!\")\n    log_channel_id: Mapped[int | None] = mapped_column(BigInteger, nullable=True)\n    welcome_channel_id: Mapped[int | None] = mapped_column(BigInteger, nullable=True)\n\nclass WarnRecord(Base):\n    __tablename__ = \"warn_records\"\n    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)\n    guild_id: Mapped[int] = mapped_column(BigInteger, ForeignKey(\"guild_configs.guild_id\", ondelete=\"CASCADE\"))\n    user_id: Mapped[int] = mapped_column(BigInteger, index=True)\n    moderator_id: Mapped[int] = mapped_column(BigInteger)\n    reason: Mapped[str] = mapped_column(String(500))\n    created_at: Mapped[datetime] = mapped_column(DateTime, server_default=func.now())"
  },
  {
    "num": 76,
    "id": "db_prisma_bot",
    "cat": "db_backend",
    "catLabel": "قواعد البيانات والـ Backend للبوتات (10)",
    "lang": "prisma",
    "title": "Prisma Schema: قاعدة بيانات لوحة تحكم بوت ديسكورد/تليجرام",
    "triggers": [
      "prisma schema discord",
      "بريزما بوت ديسكورد"
    ],
    "code": "datasource db {\n  provider = \"postgresql\"\n  url      = env(\"DATABASE_URL\")\n}\n\ngenerator client {\n  provider = \"prisma-client-js\"\n}\n\nmodel Guild {\n  id           String   @id\n  name         String\n  prefix       String   @default(\"!\")\n  logChannelId String?\n  tickets      Ticket[]\n  warns        Warn[]\n  createdAt    DateTime @default(now())\n}\n\nmodel Ticket {\n  id        Int      @id @default(autoincrement())\n  channelId String   @unique\n  userId    String\n  category  String\n  status    String   @default(\"open\")\n  guildId   String\n  guild     Guild    @relation(fields: [guildId], references: [id], onDelete: Cascade)\n  createdAt DateTime @default(now())\n}\n\nmodel Warn {\n  id          Int      @id @default(autoincrement())\n  userId      String\n  moderatorId String\n  reason      String\n  guildId     String\n  guild       Guild    @relation(fields: [guildId], references: [id], onDelete: Cascade)\n  createdAt   DateTime @default(now())\n}"
  },
  {
    "num": 77,
    "id": "be_fastapi_bot_api",
    "cat": "db_backend",
    "catLabel": "قواعد البيانات والـ Backend للبوتات (10)",
    "lang": "python",
    "title": "FastAPI: جسر تحكم بين لوحة الويب وبوت ديسكورد/تليجرام مع API Key",
    "triggers": [
      "fastapi bot bridge",
      "ربط بوت بموقع",
      "api تحكم بوت"
    ],
    "code": "import os\nfrom fastapi import FastAPI, Header, HTTPException\nfrom pydantic import BaseModel\n\napp = FastAPI(title=\"NOX Bot Bridge API\")\nAPI_KEY = os.getenv(\"BOT_API_KEY\", \"change-me-secret\")\n\nclass AnnounceReq(BaseModel):\n    channel_id: int\n    message: str\n\ndef verify_key(x_api_key: str = Header(...)):\n    if x_api_key != API_KEY:\n        raise HTTPException(status_code=401, detail=\"Invalid API Key\")\n\n@app.get(\"/health\")\ndef health():\n    return {\"status\": \"ok\"}\n\n@app.post(\"/announce\")\nasync def announce(payload: AnnounceReq, x_api_key: str = Header(...)):\n    verify_key(x_api_key)\n    # Connect to your running bot queue / HTTP endpoint here\n    return {\"queued\": True, \"channel_id\": payload.channel_id, \"preview\": payload.message[:80]}"
  },
  {
    "num": 78,
    "id": "be_express_oauth",
    "cat": "db_backend",
    "catLabel": "قواعد البيانات والـ Backend للبوتات (10)",
    "lang": "js",
    "title": "Node.js Express: تسجيل دخول OAuth2 عبر Discord للوحة تحكم البوت",
    "triggers": [
      "discord oauth2 express",
      "تسجيل دخول ديسكورد موقع"
    ],
    "code": "const express = require('express');\nconst app = express();\n\nconst CLIENT_ID = process.env.DISCORD_CLIENT_ID;\nconst CLIENT_SECRET = process.env.DISCORD_CLIENT_SECRET;\nconst REDIRECT_URI = process.env.DISCORD_REDIRECT_URI;\n\napp.get('/auth/discord', (req, res) => {\n  const url = `https://discord.com/api/oauth2/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&response_type=code&scope=identify%20guilds`;\n  res.redirect(url);\n});\n\napp.get('/auth/callback', async (req, res) => {\n  const code = req.query.code;\n  if (!code) return res.status(400).send('Missing code');\n  const body = new URLSearchParams({\n    client_id: CLIENT_ID,\n    client_secret: CLIENT_SECRET,\n    grant_type: 'authorization_code',\n    code: String(code),\n    redirect_uri: REDIRECT_URI,\n  });\n  const tokenRes = await fetch('https://discord.com/api/oauth2/token', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },\n    body,\n  });\n  const tokenData = await tokenRes.json();\n  const userRes = await fetch('https://discord.com/api/users/@me', {\n    headers: { Authorization: `Bearer ${tokenData.access_token}` },\n  });\n  const user = await userRes.json();\n  res.json({ user });\n});\n\napp.listen(4000, () => console.log('OAuth server on :4000'));"
  },
  {
    "num": 79,
    "id": "be_webhook_server",
    "cat": "db_backend",
    "catLabel": "قواعد البيانات والـ Backend للبوتات (10)",
    "lang": "js",
    "title": "Node.js Express: مستقبل Webhook محمي بتوقيع HMAC-SHA256",
    "triggers": [
      "hmac webhook node",
      "استقبال ويب هوك محمي"
    ],
    "code": "const crypto = require('crypto');\nconst express = require('express');\nconst app = express();\n\nconst SECRET = process.env.WEBHOOK_SECRET || 'super-secret';\n\napp.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {\n  const sig = req.headers['x-signature-256'] || '';\n  const expected = 'sha256=' + crypto.createHmac('sha256', SECRET).update(req.body).digest('hex');\n  const valid = sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));\n  if (!valid) return res.status(401).json({ error: 'Invalid signature' });\n  const event = JSON.parse(req.body.toString('utf8'));\n  console.log('Verified event:', event.type);\n  res.json({ received: true });\n});\n\napp.listen(5001);"
  },
  {
    "num": 80,
    "id": "be_queue_worker",
    "cat": "db_backend",
    "catLabel": "قواعد البيانات والـ Backend للبوتات (10)",
    "lang": "python",
    "title": "Python asyncio: طابور مهام خلفي مع إعادة محاولة (Exponential Backoff)",
    "triggers": [
      "asyncio queue worker",
      "طابور مهام بايثون",
      "retry backoff python"
    ],
    "code": "import asyncio\nimport logging\n\nlog = logging.getLogger(\"worker\")\n\nclass AsyncJobQueue:\n    def __init__(self, concurrency: int = 3):\n        self.queue: asyncio.Queue = asyncio.Queue()\n        self.concurrency = concurrency\n\n    async def enqueue(self, coro_fn, *args, retries: int = 3, **kwargs):\n        await self.queue.put((coro_fn, args, kwargs, retries))\n\n    async def _worker(self, idx: int):\n        while True:\n            fn, args, kwargs, retries = await self.queue.get()\n            for attempt in range(retries + 1):\n                try:\n                    await fn(*args, **kwargs)\n                    break\n                except Exception as exc:\n                    if attempt == retries:\n                        log.error(\"Worker %d failed permanently: %s\", idx, exc)\n                    else:\n                        await asyncio.sleep(2 ** attempt)\n            self.queue.task_done()\n\n    def start(self):\n        return [asyncio.create_task(self._worker(i)) for i in range(self.concurrency)]"
  },
  {
    "num": 81,
    "id": "be_env_config",
    "cat": "db_backend",
    "catLabel": "قواعد البيانات والـ Backend للبوتات (10)",
    "lang": "python",
    "title": "Python: تحقق من ملف .env بـ Pydantic + نظام Logging بدوران ملفات",
    "triggers": [
      "pydantic settings env",
      "لوق احترافي بايثون",
      "rotating logger"
    ],
    "code": "import logging\nfrom logging.handlers import RotatingFileHandler\nfrom pydantic_settings import BaseSettings\n\nclass Settings(BaseSettings):\n    discord_token: str\n    database_url: str = \"sqlite:///app.db\"\n    redis_url: str = \"redis://localhost:6379/0\"\n    test_guild_id: int | None = None\n\n    class Config:\n        env_file = \".env\"\n        env_file_encoding = \"utf-8\"\n\ndef setup_logger(name: str = \"nox\", log_file: str = \"bot.log\") -> logging.Logger:\n    logger = logging.getLogger(name)\n    logger.setLevel(logging.INFO)\n    fmt = logging.Formatter(\"%(asctime)s | %(levelname)s | %(name)s | %(message)s\")\n    file_h = RotatingFileHandler(log_file, maxBytes=5_000_000, backupCount=3, encoding=\"utf-8\")\n    file_h.setFormatter(fmt)\n    console_h = logging.StreamHandler()\n    console_h.setFormatter(fmt)\n    logger.addHandler(file_h)\n    logger.addHandler(console_h)\n    return logger"
  },
  {
    "num": 82,
    "id": "ops_systemd",
    "cat": "devops",
    "catLabel": "تشغيل وحماية وتوسيع البوتات 24/7 (5)",
    "lang": "ini",
    "title": "Linux systemd: تشغيل البوت 24/7 مع إعادة تشغيل تلقائية عند التوقف",
    "triggers": [
      "systemd bot linux",
      "تشغيل بوت 24 ساعه",
      "ملف service لينكس"
    ],
    "code": "# /etc/systemd/system/noxbot.service\n[Unit]\nDescription=NOX Discord Bot 24/7 Service\nAfter=network-online.target\nWants=network-online.target\n\n[Service]\nType=simple\nUser=ubuntu\nWorkingDirectory=/home/ubuntu/nox-bot\nExecStart=/home/ubuntu/nox-bot/.venv/bin/python main.py\nRestart=always\nRestartSec=5\nEnvironmentFile=/home/ubuntu/nox-bot/.env\n\n[Install]\nWantedBy=multi-user.target\n\n# أوامر التفعيل:\n# sudo systemctl daemon-reload\n# sudo systemctl enable --now noxbot\n# sudo journalctl -u noxbot -f"
  },
  {
    "num": 83,
    "id": "ops_docker_bot",
    "cat": "devops",
    "catLabel": "تشغيل وحماية وتوسيع البوتات 24/7 (5)",
    "lang": "yaml",
    "title": "Docker Compose: تشغيل بوت ديسكورد + PostgreSQL + Redis بحاويات",
    "triggers": [
      "docker compose bot",
      "رفع بوت دوكر",
      "dockerfile discord bot"
    ],
    "code": "# Dockerfile\nFROM python:3.12-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nCMD [\"python\", \"main.py\"]\n\n# docker-compose.yml\nservices:\n  bot:\n    build: .\n    env_file: .env\n    depends_on:\n      - db\n      - redis\n    restart: unless-stopped\n  db:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_DB: noxbot\n      POSTGRES_USER: nox\n      POSTGRES_PASSWORD: change_me\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    restart: unless-stopped\n  redis:\n    image: redis:7-alpine\n    restart: unless-stopped\nvolumes:\n  pgdata:"
  },
  {
    "num": 84,
    "id": "ops_pm2",
    "cat": "devops",
    "catLabel": "تشغيل وحماية وتوسيع البوتات 24/7 (5)",
    "lang": "js",
    "title": "PM2: تشغيل ومراقبة بوت Node.js / Discord.js بحد ذاكرة وسجلات",
    "triggers": [
      "pm2 discord.js",
      "تشغيل بوت نود 24 ساعه",
      "ecosystem.config.js"
    ],
    "code": "// ecosystem.config.js\nmodule.exports = {\n  apps: [\n    {\n      name: 'nox-discord-bot',\n      script: './index.js',\n      instances: 1,\n      autorestart: true,\n      watch: false,\n      max_memory_restart: '512M',\n      env: {\n        NODE_ENV: 'production',\n      },\n      error_file: './logs/err.log',\n      out_file: './logs/out.log',\n      time: true,\n    },\n  ],\n};\n\n// pm2 start ecosystem.config.js && pm2 save && pm2 startup"
  },
  {
    "num": 85,
    "id": "ops_sharding",
    "cat": "devops",
    "catLabel": "تشغيل وحماية وتوسيع البوتات 24/7 (5)",
    "lang": "js",
    "title": "Discord Scaling: تقسيم البوت إلى Shards للسيرفرات الكبيرة",
    "triggers": [
      "discord sharding",
      "توسيع بوت ديسكورد",
      "autoshardedbot"
    ],
    "code": "// Discord.js v14 ShardingManager (shard.js)\nconst { ShardingManager } = require('discord.js');\nrequire('dotenv').config();\n\nconst manager = new ShardingManager('./index.js', {\n  token: process.env.DISCORD_TOKEN,\n  totalShards: 'auto',\n});\n\nmanager.on('shardCreate', (shard) => {\n  console.log(`Launched shard #${shard.id}`);\n});\n\nmanager.spawn();\n\n/*\nPython discord.py equivalent:\nclass NoxBot(commands.AutoShardedBot):\n    ...\n*/"
  },
  {
    "num": 86,
    "id": "ops_backup_db",
    "cat": "devops",
    "catLabel": "تشغيل وحماية وتوسيع البوتات 24/7 (5)",
    "lang": "bash",
    "title": "Bash Cron: نسخ احتياطي يومي لـ PostgreSQL و SQLite مع حذف القديم",
    "triggers": [
      "باك اب قاعده بيانات",
      "cron backup postgres sqlite"
    ],
    "code": "#!/usr/bin/env bash\nset -euo pipefail\n\nBACKUP_DIR=\"/var/backups/noxbot\"\nDATE=\"$(date +%Y%m%d_%H%M%S)\"\nmkdir -p \"$BACKUP_DIR\"\n\n# SQLite safe online backup\nif [ -f \"/home/ubuntu/nox-bot/app.db\" ]; then\n  sqlite3 /home/ubuntu/nox-bot/app.db \".backup '$BACKUP_DIR/sqlite_$DATE.db'\"\nfi\n\n# PostgreSQL dump (compressed)\nif [ -n \"${DATABASE_URL:-}\" ]; then\n  pg_dump \"$DATABASE_URL\" | gzip > \"$BACKUP_DIR/pg_$DATE.sql.gz\"\nfi\n\n# Keep only last 14 days\nfind \"$BACKUP_DIR\" -type f -mtime +14 -delete\necho \"Backup done: $DATE\""
  }
];

  function norm(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ئ/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ى/g, "ي")
      .replace(/\s+/g, " ")
      .trim();
  }

  function formatItem(it) {
    return {
      text: [
        "#" + it.num + " — " + it.title,
        "التصنيف: " + it.catLabel + " | اللغة: " + it.lang,
        "```" + it.lang,
        it.code,
        "```",
        "أوامر مشابهة: " + it.triggers.slice(0, 3).join(" • ")
      ].join("\n")
    };
  }

  function listCategory(catKey, heading) {
    const list = catKey ? ITEMS.filter(function (x) { return x.cat === catKey; }) : ITEMS;
    const lines = [heading + " (" + list.length + "):"];
    for (let i = 0; i < list.length; i++) {
      const it = list[i];
      lines.push("بوت #" + it.num + " — " + it.title);
    }
    lines.push("");
    lines.push("لفتح أي نظام اكتب رقمه مثل: بوت #1 أو اكتب اسمه مباشرة.");
    return { text: lines.join("\n") };
  }

  function matchScore(query, it) {
    let score = 0;
    for (let i = 0; i < it.triggers.length; i++) {
      const tr = it.triggers[i];
      if (query === tr) return 1000;
      if (query.indexOf(tr) !== -1) {
        score = Math.max(score, 100 + tr.length);
      }
    }
    if (query.indexOf(it.id.replace(/_/g, " ")) !== -1) {
      score = Math.max(score, 120);
    }
    return score;
  }

  window.NOX_BOTMASTER_COUNT = ITEMS.length;

  window.NOX_BOTMASTER = function (rawText) {
    const q = norm(rawText);
    if (!q) return null;

    // 1. Direct index lookup: بوت #1 .. #86
    const numMatch = q.match(/^(?:بوت|bot|bm)\s*#?\s*(\d{1,2})$/);
    if (numMatch) {
      const n = parseInt(numMatch[1], 10);
      const found = ITEMS.find(function (x) { return x.num === n; });
      if (found) return formatItem(found);
      return { text: "الرقم غير موجود. المتاح من #1 إلى #" + ITEMS.length + "." };
    }

    // 2. Category / full list commands (normalized Arabic)
    if (/^(?:اوامر بوتات|قايمه البوتات|اوامر ديسكورد كامله|botmaster)$/.test(q)) {
      return listCategory(null, "موسوعة NOX للبوتات الشاملة — botmaster.js (86 نظام)");
    }
    if (/^(?:اوامر ديسكورد بايثون|بوتات discord\.py|ديسكورد بايثون)$/.test(q)) {
      return listCategory("dc_py", "أنظمة وبوتات Discord.py 2.x");
    }
    if (/^(?:اوامر discord\.js|اوامر ديسكورد نود|ديسكورد جافاسكربت)$/.test(q)) {
      return listCategory("dc_js", "أنظمة وبوتات Discord.js v14");
    }
    if (/^(?:اوامر موسيقي|بوتات موسيقي|موسيقي ديسكورد|اوامر اغاني)$/.test(q)) {
      return listCategory("music", "بوتات الموسيقى والراديو 24/7");
    }
    if (/^(?:اوامر العاب ديسكورد|العاب شات|العاب بوت|ميني قيمز)$/.test(q)) {
      return listCategory("games", "ألعاب الشات والميني قيمز في ديسكورد (22 لعبة)");
    }
    if (/^(?:اوامر سيستم|بوت سيستم|لوحه بوت|انظمه ديسكورد)$/.test(q)) {
      return listCategory("system", "بوت السيستم الكامل ولوحة التحكم والحماية");
    }
    if (/^(?:اوامر تليجرام|بوتات تليجرام|تيليجرام)$/.test(q)) {
      return listCategory("telegram", "بوتات Telegram الاحترافية");
    }
    if (/^(?:اوامر قواعد بيانات|اوامر باك اند|قواعد بيانات البوتات)$/.test(q)) {
      return listCategory("db_backend", "قواعد البيانات والـ Backend للبوتات");
    }
    if (/^(?:اوامر رفع البوت|اوامر تشغيل البوت|ديف اوبس بوت)$/.test(q)) {
      return listCategory("devops", "تشغيل وحماية وتوسيع البوتات 24/7");
    }

    // 3. Direct trigger match
    let best = null;
    let bestScore = 0;
    for (let i = 0; i < ITEMS.length; i++) {
      const s = matchScore(q, ITEMS[i]);
      if (s > bestScore) {
        bestScore = s;
        best = ITEMS[i];
      }
    }

    if (best && bestScore >= 100) {
      return formatItem(best);
    }

    return null;
  };
})();