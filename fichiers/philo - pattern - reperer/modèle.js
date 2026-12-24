// ============================================
// CONNECTEURS LOGIQUES PAR CATÉGORIE
// ============================================
window.connecteursData = {
	connecteurs: {
		"catégorie 1": [
			"mot à surligner 1.1", "mot à surligner 1.2", "mot à surligner 1.3", "mot à surligner 1.4", "mot à surligner 1.5", "mot à surligner 1.6", "mot à surligner 1.7", "mot à surligner 1.8", "mot à surligner 1.9"
		],
		"catégorie 2": [
			"mot à surligner 2.1", "mot à surligner 2.2", "mot à surligner 2.3", "mot à surligner 2.4", "mot à surligner 2.5", "mot à surligner 2.6", "mot à surligner 2.7", "mot à surligner 2.8", "mot à surligner 2.9"
		],
		"catégorie 3": [
			"mot à surligner 3.1", "mot à surligner 3.2", "mot à surligner 3.3", "mot à surligner 3.4", "mot à surligner 3.5", "mot à surligner 3.6", "mot à surligner 3.7", "mot à surligner 3.8", "mot à surligner 3.9"
		],
		"catégorie 4": [
			"mot à surligner 4.1", "mot à surligner 4.2", "mot à surligner 4.3", "mot à surligner 4.4", "mot à surligner 4.5", "mot à surligner 4.6", "mot à surligner 4.7", "mot à surligner 4.8", "mot à surligner 4.9"
		],
		"catégorie 5": [
			"mot à surligner 5.1", "mot à surligner 5.2", "mot à surligner 5.3", "mot à surligner 5.4", "mot à surligner 5.5", "mot à surligner 5.6", "mot à surligner 5.7", "mot à surligner 5.8", "mot à surligner 5.9"
		],
		"catégorie 6": [
			"mot à surligner 6.1", "mot à surligner 6.2", "mot à surligner 6.3", "mot à surligner 6.4", "mot à surligner 6.5", "mot à surligner 6.6", "mot à surligner 6.7", "mot à surligner 6.8", "mot à surligner 6.9"
		],
		"catégorie 7": [
			"mot à surligner 7.1", "mot à surligner 7.2", "mot à surligner 7.3", "mot à surligner 7.4", "mot à surligner 7.5", "mot à surligner 7.6", "mot à surligner 7.7", "mot à surligner 7.8", "mot à surligner 7.9"
		],
		"catégorie 8": [
			"mot à surligner 8.1", "mot à surligner 8.2", "mot à surligner 8.3", "mot à surligner 8.4", "mot à surligner 8.5", "mot à surligner 8.6", "mot à surligner 8.7", "mot à surligner 8.8", "mot à surligner 8.9"
		],
		"catégorie 9": [
			"mot à surligner 9.1", "mot à surligner 9.2", "mot à surligner 9.3", "mot à surligner 9.4", "mot à surligner 9.5", "mot à surligner 9.6", "mot à surligner 9.7", "mot à surligner 9.8", "mot à surligner 9.9"
		]
	}
};

// ============================================
// COULEURS PAR CATÉGORIE (utilisées par le HTML)
// ============================================
window.textData = {
	categoryColors: {
		"catégorie 1": '#FF0000',
		"catégorie 2": '#00ff00',
		"catégorie 3": '#2DDFF3',
		"catégorie 4": '#FFA500',
		"catégorie 5": '#8A2BE2',
		"catégorie 6": '#FF1493',
		"catégorie 7": '#FF6347',
		"catégorie 8": '#32CD32',
		"catégorie 9": '#1E90FF'
	}
};

// ============================================
// TITRE / SOUS-TITRE
// ============================================
window.titre = "AUTEUR 1, Titre 1";
window.sousTitre = "identifier des machins";

// ============================================
// TEXTE À TRAVAILLER (format attendu par le HTML)
// ============================================
window.philosophyData = {
	source: "AUTEUR 1, <em>Titre 1</em>, livre 0, chap. 0, <br>in <em>Œuvres complètes</em>, Editeur 1, Collection, 1900, pp.00-00.",
	texte: `« **mot à surligner 1.1**, blablabla, **mot à surligner 2.1** blablabla, blablabla blablabla blablabla. **mot à surligner 3.1** blablabla : **mot à surligner 4.1** blablabla blablabla **mot à surligner 5.1** blablabla blablabla **mot à surligner 6.1** blablabla blablabla, **mot à surligner 7.1** blablabla blablabla blablabla. **mot à surligner 8.1**  . **mot à surligner 9.1**, blablabla blablabla blablabla. **mot à surligner 1.2** blablabla, blablabla blablabla blablabla blablabla, blablabla blablabla blablabla, **mot à surligner 2.2** blablabla, blablabla blablabla blablabla. **mot à surligner 3.2**, blablabla, blablabla blablabla blablabla blablabla blablabla blablabla **mot à surligner 4.2** blablabla, blablabla blablabla blablabla. **mot à surligner 5.2**, blablabla, blablabla blablabla. **mot à surligner 6.2** blablabla, blablabla blablabla blablabla, **mot à surligner 7.2** blablabla. **mot à surligner 8.2**, blablabla blablabla blablabla, **mot à surligner 9.2** blablabla blablabla. »`
};

// ============================================
// QUESTIONS (optionnel — le HTML accepte [])
// ============================================
window.questions = [];

console.log('Fichier textes.js chargé — philosophyData.texte présent :', !!window.philosophyData.texte);