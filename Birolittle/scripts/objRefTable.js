const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Keyboard,
		C3.Plugins.TiledBg,
		C3.Plugins.Sprite,
		C3.Behaviors.Pin,
		C3.Behaviors.scrollto,
		C3.Behaviors.Platform,
		C3.Behaviors.solid,
		C3.Plugins.System.Cnds.OnLayoutStart,
		C3.Plugins.Sprite.Acts.SetPosToObject,
		C3.Behaviors.Pin.Acts.PinByProperties,
		C3.Plugins.System.Cnds.IsGroupActive,
		C3.Behaviors.Platform.Cnds.IsMoving,
		C3.Plugins.Sprite.Acts.SetAnim,
		C3.Behaviors.Platform.Cnds.IsJumping,
		C3.Behaviors.Platform.Cnds.IsFalling,
		C3.Behaviors.Platform.Cnds.OnLand,
		C3.Behaviors.Platform.Cnds.OnStop,
		C3.Plugins.Keyboard.Cnds.IsKeyDown,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.Sprite.Acts.SetPos
	];
};
self.C3_JsPropNameTable = [
	{Teclado: 0},
	{PlanoDeFundoEmBlocos4: 0},
	{Fixar: 0},
	{CentrarEm: 0},
	{Jogador: 0},
	{Plataforma: 0},
	{Jogador_sensor: 0},
	{coin: 0},
	{Sólido: 0},
	{block_plank: 0},
	{block_fall: 0},
	{block_rest: 0},
	{block_idle: 0},
	{block: 0},
	{block_corner2: 0},
	{shaded_medal1: 0},
	{PlanoDeFundoEmBlocos: 0}
];

self.InstanceType = {
	Teclado: class extends self.IInstance {},
	PlanoDeFundoEmBlocos4: class extends self.ITiledBackgroundInstance {},
	Jogador: class extends self.ISpriteInstance {},
	Jogador_sensor: class extends self.ISpriteInstance {},
	coin: class extends self.ISpriteInstance {},
	block_plank: class extends self.ISpriteInstance {},
	block_fall: class extends self.ISpriteInstance {},
	block_rest: class extends self.ISpriteInstance {},
	block_idle: class extends self.ISpriteInstance {},
	block: class extends self.ISpriteInstance {},
	block_corner2: class extends self.ISpriteInstance {},
	shaded_medal1: class extends self.ISpriteInstance {},
	PlanoDeFundoEmBlocos: class extends self.ITiledBackgroundInstance {}
}