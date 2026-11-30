const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Keyboard,
		C3.Plugins.Mouse,
		C3.Plugins.Text,
		C3.Plugins.Sprite
	];
};
self.C3_JsPropNameTable = [
	{Keyboard: 0},
	{Mouse: 0},
	{Txt: 0},
	{Player: 0},
	{ZGosma: 0},
	{ZCerebro: 0},
	{ZAzul: 0},
	{Monstro: 0},
	{Fisico: 0},
	{NPCCachos: 0},
	{NPCGravata: 0},
	{Boss: 0},
	{Cenario: 0},
	{Item: 0},
	{Retrato: 0},
	{Px: 0},
	{Bola: 0}
];

self.InstanceType = {
	Keyboard: class extends self.IInstance {},
	Mouse: class extends self.IInstance {},
	Txt: class extends self.ITextInstance {},
	Player: class extends self.ISpriteInstance {},
	ZGosma: class extends self.ISpriteInstance {},
	ZCerebro: class extends self.ISpriteInstance {},
	ZAzul: class extends self.ISpriteInstance {},
	Monstro: class extends self.ISpriteInstance {},
	Fisico: class extends self.ISpriteInstance {},
	NPCCachos: class extends self.ISpriteInstance {},
	NPCGravata: class extends self.ISpriteInstance {},
	Boss: class extends self.ISpriteInstance {},
	Cenario: class extends self.ISpriteInstance {},
	Item: class extends self.ISpriteInstance {},
	Retrato: class extends self.ISpriteInstance {},
	Px: class extends self.ISpriteInstance {},
	Bola: class extends self.ISpriteInstance {}
}