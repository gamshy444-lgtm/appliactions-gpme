--[[
	OBBY DES ÎLES - générateur de map Roblox
	==========================================
	Comment l'utiliser :
	  1. Ouvre Roblox Studio > nouveau "Baseplate".
	  2. Menu Affichage (View) > Barre de commandes (Command Bar).
	  3. Colle TOUT ce fichier dans la barre de commandes, appuie sur Entrée.
	  4. La map apparaît dans Workspace > ObbyMap, et le script de jeu
	     dans ServerScriptService > ObbyGameplay.
	  5. Clique sur "Play" pour tester. Ctrl+Z annule tout si besoin.

	Contenu :
	  - Départ + 5 sections + arrivée, au-dessus d'une mer de lave
	  - Section 1 : sauts de plateformes
	  - Section 2 : poutres étroites au-dessus de la lave
	  - Section 3 : plateformes mobiles
	  - Section 4 : barre tournante mortelle + échelle (truss)
	  - Section 5 : plateformes qui disparaissent
	  - Checkpoints avec compteur "Étape" dans le classement
]]

local CS = game:GetService("CollectionService")
local Lighting = game:GetService("Lighting")
local SSS = game:GetService("ServerScriptService")
local CHS = game:GetService("ChangeHistoryService")

-- Nettoyage d'une ancienne version
if workspace:FindFirstChild("ObbyMap") then workspace.ObbyMap:Destroy() end
if SSS:FindFirstChild("ObbyGameplay") then SSS.ObbyGameplay:Destroy() end

local map = Instance.new("Folder")
map.Name = "ObbyMap"
map.Parent = workspace

local Y0 = 50
local C = {
	start  = Color3.fromRGB(90, 200, 120),
	jump   = Color3.fromRGB(80, 160, 255),
	beam   = Color3.fromRGB(240, 240, 240),
	lava   = Color3.fromRGB(255, 85, 0),
	mover  = Color3.fromRGB(170, 100, 255),
	spin   = Color3.fromRGB(255, 40, 60),
	fade   = Color3.fromRGB(255, 220, 80),
	check  = Color3.fromRGB(0, 255, 140),
	gold   = Color3.fromRGB(255, 200, 40),
	stone  = Color3.fromRGB(120, 120, 130),
}

local function make(name, size, pos, color, mat, parent)
	local p = Instance.new("Part")
	p.Name = name
	p.Size = size
	p.Position = pos
	p.Color = color
	p.Material = mat or Enum.Material.SmoothPlastic
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.Parent = parent or map
	return p
end

local function section(name)
	local f = Instance.new("Folder")
	f.Name = name
	f.Parent = map
	return f
end

local stage = 0
local function checkpoint(z, parent)
	stage = stage + 1
	local base = make("CheckpointBase" .. stage, Vector3.new(16, 2, 16), Vector3.new(0, Y0, z), C.stone, Enum.Material.Slate, parent)
	local pad = make("Checkpoint" .. stage, Vector3.new(8, 0.4, 8), Vector3.new(0, Y0 + 1.2, z), C.check, Enum.Material.Neon, parent)
	pad:SetAttribute("Stage", stage)
	CS:AddTag(pad, "Checkpoint")
	local light = Instance.new("PointLight")
	light.Color = C.check
	light.Range = 14
	light.Parent = pad
	return base
end

-- ========== ENVIRONNEMENT ==========
local lavaSea = make("MerDeLave", Vector3.new(400, 2, 900), Vector3.new(0, Y0 - 25, 380), C.lava, Enum.Material.Neon)
CS:AddTag(lavaSea, "Kill")

Lighting.ClockTime = 16.5
Lighting.Brightness = 2
if not Lighting:FindFirstChildOfClass("Atmosphere") then
	local atm = Instance.new("Atmosphere")
	atm.Density = 0.3
	atm.Color = Color3.fromRGB(255, 200, 170)
	atm.Decay = Color3.fromRGB(255, 120, 80)
	atm.Parent = Lighting
end

-- ========== DÉPART ==========
local sStart = section("0_Depart")
make("PlateformeDepart", Vector3.new(24, 2, 24), Vector3.new(0, Y0, 0), C.start, Enum.Material.Grass, sStart)
local spawn = Instance.new("SpawnLocation")
spawn.Name = "Spawn"
spawn.Size = Vector3.new(8, 1, 8)
spawn.Position = Vector3.new(0, Y0 + 1.5, 0)
spawn.Anchored = true
spawn.Neutral = true
spawn.Duration = 0
spawn.Color = C.start
spawn.Material = Enum.Material.Neon
spawn.Parent = sStart

local z = 12 -- bord avant de la dernière plateforme posée

-- ========== SECTION 1 : SAUTS ==========
local s1 = section("1_Sauts")
for i = 1, 8 do
	local gap = 4 + i * 0.5
	local x = (i % 2 == 0) and 5 or -5
	local y = Y0 + (i % 3) * 1.5
	z = z + gap + 3
	make("Saut" .. i, Vector3.new(6, 1, 6), Vector3.new(x, y, z), C.jump, Enum.Material.Plastic, s1)
	z = z + 3
end
z = z + 5 + 8
checkpoint(z, s1)
z = z + 8

-- ========== SECTION 2 : POUTRES SUR LA LAVE ==========
local s2 = section("2_Poutres")
local lavaLen = 60
local pool = make("BassinLave", Vector3.new(30, 1, lavaLen), Vector3.new(0, Y0 - 0.5, z + lavaLen / 2), C.lava, Enum.Material.Neon, s2)
CS:AddTag(pool, "Kill")
-- 3 poutres en zigzag reliées par de petits paliers
local beams = {
	{ x = -8, z1 = 0,  z2 = 20 },
	{ x = 0,  z1 = 20, z2 = 40 },
	{ x = 8,  z1 = 40, z2 = 60 },
}
for i, b in ipairs(beams) do
	local len = b.z2 - b.z1
	make("Poutre" .. i, Vector3.new(1.6, 1, len), Vector3.new(b.x, Y0 + 0.5, z + b.z1 + len / 2), C.beam, Enum.Material.Marble, s2)
	if i < #beams then
		local nx = beams[i + 1].x
		make("Palier" .. i, Vector3.new(math.abs(nx - b.x) + 3, 1, 3), Vector3.new((b.x + nx) / 2, Y0 + 0.5, z + b.z2), C.beam, Enum.Material.Marble, s2)
	end
end
make("EntreePoutres", Vector3.new(30, 1, 3), Vector3.new(0, Y0 + 0.5, z - 1.5), C.beam, Enum.Material.Marble, s2)
z = z + lavaLen + 8
checkpoint(z, s2)
z = z + 8

-- ========== SECTION 3 : PLATEFORMES MOBILES ==========
local s3 = section("3_Mobiles")
for i = 1, 5 do
	z = z + 9
	local p = make("Mobile" .. i, Vector3.new(7, 1, 7), Vector3.new(0, Y0, z), C.mover, Enum.Material.Glass, s3)
	p:SetAttribute("Amplitude", 9 + i)
	p:SetAttribute("Period", 4 - i * 0.3)
	p:SetAttribute("Phase", i * 1.3)
	CS:AddTag(p, "Mover")
	z = z + 3.5
end
z = z + 6 + 8
checkpoint(z, s3)
z = z + 8

-- ========== SECTION 4 : BARRE TOURNANTE + ÉCHELLE ==========
local s4 = section("4_Tourniquet")
z = z + 3
local discZ = z + 18
local disc = make("Disque", Vector3.new(2, 36, 36), Vector3.new(0, Y0, discZ), C.stone, Enum.Material.Concrete, s4)
disc.Shape = Enum.PartType.Cylinder
disc.Orientation = Vector3.new(0, 0, 90)
make("Pont", Vector3.new(6, 1, 6), Vector3.new(0, Y0 + 0.5, z), C.stone, Enum.Material.Concrete, s4)
local hub = make("Axe", Vector3.new(3, 6, 3), Vector3.new(0, Y0 + 4, discZ), C.stone, Enum.Material.Metal, s4)
local bar = make("BarreMortelle", Vector3.new(34, 1.2, 1.2), Vector3.new(0, Y0 + 2.2, discZ), C.spin, Enum.Material.Neon, s4)
bar:SetAttribute("Speed", 1.6)
CS:AddTag(bar, "Kill")
CS:AddTag(bar, "Spinner")
-- échelle au fond du disque
local truss = Instance.new("TrussPart")
truss.Name = "Echelle"
truss.Size = Vector3.new(2, 24, 2)
truss.Position = Vector3.new(0, Y0 + 13, discZ + 17)
truss.Anchored = true
truss.Color = C.stone
truss.Parent = s4
local Y1 = Y0 + 24
make("PlateformeHaute", Vector3.new(16, 2, 14), Vector3.new(0, Y1, discZ + 25), C.stone, Enum.Material.Slate, s4)
z = discZ + 32

-- les sections suivantes sont en hauteur
Y0 = Y1
z = z + 8
checkpoint(z, s4)
z = z + 8

-- ========== SECTION 5 : PLATEFORMES QUI DISPARAISSENT ==========
local s5 = section("5_Disparition")
for i = 1, 10 do
	local x = math.sin(i * 0.9) * 7
	z = z + 4 + 3
	local p = make("Fragile" .. i, Vector3.new(6, 1, 6), Vector3.new(x, Y0, z), C.fade, Enum.Material.Plastic, s5)
	CS:AddTag(p, "Fade")
	z = z + 3
end
z = z + 4

-- ========== ARRIVÉE ==========
local sEnd = section("6_Arrivee")
local finishZ = z + 12
make("PlateformeArrivee", Vector3.new(28, 2, 24), Vector3.new(0, Y0, finishZ), C.gold, Enum.Material.Foil, sEnd)
local finish = make("Arrivee", Vector3.new(12, 0.4, 12), Vector3.new(0, Y0 + 1.2, finishZ), C.gold, Enum.Material.Neon, sEnd)
CS:AddTag(finish, "Finish")
for _, side in ipairs({ -1, 1 }) do
	make("Pilier", Vector3.new(2, 14, 2), Vector3.new(side * 12, Y0 + 8, finishZ + 10), C.gold, Enum.Material.Neon, sEnd)
end
local sign = make("Panneau", Vector3.new(26, 5, 1), Vector3.new(0, Y0 + 13, finishZ + 10), Color3.fromRGB(30, 30, 40), Enum.Material.SmoothPlastic, sEnd)
local gui = Instance.new("SurfaceGui")
gui.Face = Enum.NormalId.Front
gui.Parent = sign
local label = Instance.new("TextLabel")
label.Size = UDim2.fromScale(1, 1)
label.BackgroundTransparency = 1
label.Text = "BRAVO ! OBBY TERMINÉ"
label.TextScaled = true
label.Font = Enum.Font.FredokaOne
label.TextColor3 = C.gold
label.Parent = gui

-- ========== SCRIPT DE JEU ==========
local gameplay = Instance.new("Script")
gameplay.Name = "ObbyGameplay"
gameplay.Source = [==[
local CS = game:GetService("CollectionService")
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")

local lastCheckpoint = {}

local function humanoidFrom(hit)
	local model = hit and hit.Parent
	return model and model:FindFirstChildOfClass("Humanoid"), model
end

-- Leaderstats + respawn au dernier checkpoint
local function setup(plr)
	local ls = Instance.new("Folder")
	ls.Name = "leaderstats"
	ls.Parent = plr
	local st = Instance.new("IntValue")
	st.Name = "Etape"
	st.Parent = ls
	local wins = Instance.new("IntValue")
	wins.Name = "Victoires"
	wins.Parent = ls

	plr.CharacterAdded:Connect(function(char)
		local cp = lastCheckpoint[plr]
		if cp then
			char:WaitForChild("HumanoidRootPart")
			task.wait()
			char:PivotTo(cp.CFrame + Vector3.new(0, 4, 0))
		end
	end)
end
Players.PlayerAdded:Connect(setup)
for _, plr in ipairs(Players:GetPlayers()) do setup(plr) end
Players.PlayerRemoving:Connect(function(plr) lastCheckpoint[plr] = nil end)

-- Lave / barre : mort instantanée
for _, p in ipairs(CS:GetTagged("Kill")) do
	p.Touched:Connect(function(hit)
		local hum = humanoidFrom(hit)
		if hum then hum.Health = 0 end
	end)
end

-- Checkpoints
for _, p in ipairs(CS:GetTagged("Checkpoint")) do
	p.Touched:Connect(function(hit)
		local _, model = humanoidFrom(hit)
		local plr = model and Players:GetPlayerFromCharacter(model)
		if not plr then return end
		local st = plr:FindFirstChild("leaderstats") and plr.leaderstats:FindFirstChild("Etape")
		local n = p:GetAttribute("Stage")
		if st and n and st.Value < n then
			st.Value = n
			lastCheckpoint[plr] = p
		end
	end)
end

-- Arrivée
local finished = {}
for _, p in ipairs(CS:GetTagged("Finish")) do
	p.Touched:Connect(function(hit)
		local _, model = humanoidFrom(hit)
		local plr = model and Players:GetPlayerFromCharacter(model)
		if not plr or finished[plr] then return end
		finished[plr] = true
		plr.leaderstats.Victoires.Value += 1
		local root = model:FindFirstChild("HumanoidRootPart")
		if root then
			local fx = Instance.new("Sparkles")
			fx.Parent = root
		end
		-- recommencer : retour au départ après 5 s
		task.delay(5, function()
			finished[plr] = nil
			lastCheckpoint[plr] = nil
			plr.leaderstats.Etape.Value = 0
			plr:LoadCharacter()
		end)
	end)
end

-- Plateformes qui disparaissent
for _, p in ipairs(CS:GetTagged("Fade")) do
	local busy = false
	p.Touched:Connect(function(hit)
		if busy or not humanoidFrom(hit) then return end
		busy = true
		for i = 1, 10 do
			p.Transparency = i / 10
			task.wait(0.08)
		end
		p.CanCollide = false
		task.wait(2.5)
		p.CanCollide = true
		p.Transparency = 0
		busy = false
	end)
end

-- Plateformes mobiles (la vitesse transporte le joueur) + barre tournante
local movers = {}
for _, p in ipairs(CS:GetTagged("Mover")) do
	table.insert(movers, { part = p, origin = p.Position })
end
local spinners = CS:GetTagged("Spinner")

RunService.Heartbeat:Connect(function(dt)
	local t = os.clock()
	for _, m in ipairs(movers) do
		local p = m.part
		local amp = p:GetAttribute("Amplitude") or 10
		local w = 2 * math.pi / (p:GetAttribute("Period") or 3)
		local ph = p:GetAttribute("Phase") or 0
		p.Position = m.origin + Vector3.new(math.sin(t * w + ph) * amp, 0, 0)
		p.AssemblyLinearVelocity = Vector3.new(math.cos(t * w + ph) * amp * w, 0, 0)
	end
	for _, s in ipairs(spinners) do
		local speed = s:GetAttribute("Speed") or 1.5
		s.CFrame = s.CFrame * CFrame.Angles(0, speed * dt, 0)
	end
end)
]==]
gameplay.Parent = SSS

CHS:SetWaypoint("Obby des Iles genere")
print("Obby des Îles généré ! " .. stage .. " checkpoints. Clique sur Play pour tester.")
