const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.solid,
		C3.Behaviors.Sin,
		C3.Plugins.Text,
		C3.Behaviors.Anchor,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Cnds.CompareVar
	];
};
self.C3_JsPropNameTable = [
	{Plataforma: 0},
	{Ekaterina: 0},
	{Diamante: 0},
	{Sólido: 0},
	{Senóide: 0},
	{Bruxa: 0},
	{limbo: 0},
	{plataforma_fixa: 0},
	{plataforma_fixa2: 0},
	{plataforma_movel: 0},
	{Âncora: 0},
	{parabens: 0},
	{VocêPerdeu: 0},
	{pontos: 0},
	{ceu: 0},
	{Sprite: 0},
	{Sprite2: 0},
	{Sprite3: 0},
	{ContagemPontos: 0}
];

self.InstanceType = {
	Ekaterina: class extends self.ISpriteInstance {},
	Diamante: class extends self.ISpriteInstance {},
	Bruxa: class extends self.ISpriteInstance {},
	limbo: class extends self.ISpriteInstance {},
	plataforma_fixa: class extends self.ISpriteInstance {},
	plataforma_fixa2: class extends self.ISpriteInstance {},
	plataforma_movel: class extends self.ISpriteInstance {},
	parabens: class extends self.ITextInstance {},
	VocêPerdeu: class extends self.ITextInstance {},
	pontos: class extends self.ITextInstance {},
	ceu: class extends self.ISpriteInstance {},
	Sprite: class extends self.ISpriteInstance {},
	Sprite2: class extends self.ISpriteInstance {},
	Sprite3: class extends self.ISpriteInstance {}
}