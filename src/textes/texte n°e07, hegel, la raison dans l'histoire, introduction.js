// ============================================
// DONNÉES GÉNÉRALES
// ============================================

window.titre = "QUIZ";
window.sousTitre = "Tester ses connaissances sur un texte de Hegel";

// ============================================
// DONNÉES DU TEXTE PHILOSOPHIQUE
// ============================================

window.philosophyData = {
	texte: "« [1] La ruse de la raison consiste **en ceci** qu'elle laisse agir les passions, **de sorte que** les agents réalisent ses fins sans le savoir. [2] **En effet**, les individus poursuivent leurs intérêts particuliers ; **cependant**, quelque chose de plus se produit **grâce à** leur action. [3] **Car** derrière le théâtre apparent des passions et des conflits, la raison travaille. [4] **Ainsi**, César, en poursuivant son pouvoir personnel, a abattu la République romaine et a accompli une nécessité historique. [5] **Par conséquent**, les grands hommes sont les instruments inconscients de l'Esprit du monde. [6] **Toutefois**, ils paient le prix de leur grandeur par le malheur et la solitude. [7] **En revanche**, le résultat de leur action est l'avancement de la conscience de la liberté. [8] **Donc**, l'histoire universelle est le progrès dans la conscience de la liberté. [9] **Finalement**, l'État est la réalisation de l'Idée éthique et la marche de Dieu dans le monde. »",
	source: "Georg Wilhelm Friedrich HEGEL, <em>La Raison dans l'Histoire</em>, Introduction, trad. Kostas Papaioannou, 10/18, 1965, pp.78-79"
};

// ============================================
// QUESTIONS DU QUIZ
// ============================================

window.questions = [
    { 
        question: "Question n°1 : En quoi consiste la ruse de la raison selon Hegel ?",
        answers: [
            "à empêcher les passions d'agir", 
            "à laisser agir les passions pour réaliser ses fins", 
            "à supprimer les intérêts particuliers"
        ], 
        correct: 2,
        explanation: "Hegel affirme : « La ruse de la raison consiste en ceci qu'elle laisse agir les passions, de sorte que les agents réalisent ses fins sans le savoir. » Cette conception de la ruse de la raison est au cœur de la philosophie de l'histoire de Hegel. La raison universelle utilise les passions humaines (intérêts particuliers, ambitions, désirs) comme moyens pour réaliser ses propres fins (le progrès de la liberté). Les individus croient poursuivre leurs propres intérêts, mais ils réalisent en réalité les desseins de l'Esprit du monde. Cette conception dialectique de l'histoire montre comment la raison se sert des passions pour se réaliser."
    },
    { 
        question: "Question n°2 : Que poursuivent les individus selon Hegel ?",
        answers: [
            "leurs intérêts particuliers", 
            "les fins de la raison", 
            "le bien commun"
        ], 
        correct: 1,
        explanation: "Hegel affirme : « les individus poursuivent leurs intérêts particuliers ; cependant, quelque chose de plus se produit grâce à leur action. » Cette conception de l'action humaine est au cœur de la philosophie de l'histoire de Hegel : les individus agissent en fonction de leurs intérêts particuliers (ambitions, désirs, passions), mais leur action produit des effets qui dépassent leurs intentions. C'est ce que Hegel appelle la « ruse de la raison » : la raison universelle utilise les intérêts particuliers pour réaliser ses propres fins. Les individus sont donc des instruments inconscients de l'Esprit du monde."
    },
    { 
        question: "Question n°3 : Que se produit-il grâce à l'action des individus ?",
        answers: [
            "quelque chose de plus que leurs intentions", 
            "rien de plus que leurs intentions", 
            "moins que leurs intentions"
        ], 
        correct: 1,
        explanation: "Hegel affirme : « quelque chose de plus se produit grâce à leur action. » Cette conception de l'action humaine est au cœur de la philosophie de l'histoire de Hegel : les individus agissent en fonction de leurs intérêts particuliers, mais leur action produit des effets qui dépassent leurs intentions. C'est ce que Hegel appelle la « ruse de la raison » : la raison universelle utilise les intérêts particuliers pour réaliser ses propres fins. Les individus sont donc des instruments inconscients de l'Esprit du monde. Cette conception dialectique de l'histoire montre comment la raison se sert des passions pour se réaliser."
    },
    { 
        question: "Question n°4 : Que fait la raison derrière le théâtre apparent ?",
        answers: [
            "elle travaille", 
            "elle dort", 
            "elle disparaît"
        ], 
        correct: 1,
        explanation: "Hegel affirme : « derrière le théâtre apparent des passions et des conflits, la raison travaille. » Cette conception de la raison comme force agissante dans l'histoire est au cœur de la philosophie de Hegel. Derrière les apparences (passions, conflits, guerres), la raison universelle poursuit son œuvre : le progrès de la conscience de la liberté. Cette conception de la raison comme « ruse » signifie que la raison n'agit pas directement, mais indirectement, en utilisant les passions humaines comme moyens. Cette conception dialectique de l'histoire montre comment la raison se réalise à travers les contradictions et les conflits."
    },
    { 
        question: "Question n°5 : Quel exemple Hegel donne-t-il de la ruse de la raison ?",
        answers: [
            "Socrate", 
            "César", 
            "Napoléon"
        ], 
        correct: 2,
        explanation: "Hegel donne l'exemple de César : « César, en poursuivant son pouvoir personnel, a abattu la République romaine et a accompli une nécessité historique. » Cet exemple illustre la ruse de la raison : César poursuivait son ambition personnelle (le pouvoir), mais son action a réalisé une nécessité historique (la fin de la République romaine et l'avènement de l'Empire). César croyait agir pour lui-même, mais il était en réalité l'instrument de l'Esprit du monde. Cet exemple montre comment les grands hommes, en poursuivant leurs intérêts particuliers, réalisent les desseins de la raison universelle."
    },
    { 
        question: "Question n°6 : Qu'ont accompli César et les grands hommes selon Hegel ?",
        answers: [
            "leurs intérêts personnels seulement", 
            "une nécessité historique", 
            "rien d'important"
        ], 
        correct: 2,
        explanation: "Hegel affirme : « César, en poursuivant son pouvoir personnel, a abattu la République romaine et a accompli une nécessité historique. » Cette conception de l'action des grands hommes est au cœur de la philosophie de l'histoire de Hegel : les grands hommes ne sont pas simplement des individus ambitieux, ils sont les instruments de l'Esprit du monde. Leur action réalise une nécessité historique, c'est-à-dire une étape du progrès de la conscience de la liberté. César, en poursuivant son pouvoir personnel, a réalisé la transition de la République à l'Empire, qui était une nécessité historique. Cette conception dialectique de l'histoire montre comment les individus sont les agents de la raison universelle."
    },
    { 
        question: "Question n°7 : Que sont les grands hommes selon Hegel ?",
        answers: [
            "des instruments inconscients de l'Esprit du monde", 
            "des héros autonomes", 
            "des tyrans"
        ], 
        correct: 1,
        explanation: "Hegel affirme : « les grands hommes sont les instruments inconscients de l'Esprit du monde. » Cette conception des grands hommes est au cœur de la philosophie de l'histoire de Hegel : les grands hommes ne sont pas des héros autonomes qui font l'histoire par leur seule volonté, mais des instruments de l'Esprit du monde. Ils croient poursuivre leurs propres intérêts, mais ils réalisent en réalité les desseins de la raison universelle. Ils sont donc des instruments inconscients : ils ne savent pas qu'ils réalisent une nécessité historique. Cette conception dialectique de l'histoire montre comment les individus sont les agents de la raison universelle."
    },
    { 
        question: "Question n°8 : Quel prix les grands hommes paient-ils selon Hegel ?",
        answers: [
            "la richesse", 
            "le malheur et la solitude", 
            "la gloire"
        ], 
        correct: 2,
        explanation: "Hegel affirme : « ils paient le prix de leur grandeur par le malheur et la solitude. » Cette conception tragique des grands hommes est au cœur de la philosophie de l'histoire de Hegel : les grands hommes, qui réalisent les desseins de l'Esprit du monde, ne sont pas heureux. Ils sont souvent incompris, rejetés, voire tués par leurs contemporains. Leur grandeur les isole et les conduit au malheur. Cette conception tragique de l'histoire montre que les individus ne sont pas récompensés pour leur rôle dans le progrès de la raison : ils sont des instruments, non des fins. Cette conception dialectique de l'histoire est développée dans les Leçons sur la philosophie de l'histoire."
    },
    { 
        question: "Question n°9 : Quel est le résultat de l'action des grands hommes ?",
        answers: [
            "l'avancement de la conscience de la liberté", 
            "la fin de l'histoire", 
            "le retour à l'état de nature"
        ], 
        correct: 1,
        explanation: "Hegel affirme : « le résultat de leur action est l'avancement de la conscience de la liberté. » Cette conception du progrès de la conscience de la liberté est au cœur de la philosophie de l'histoire de Hegel. L'histoire universelle est le progrès dans la conscience de la liberté : les hommes prennent progressivement conscience de leur liberté et réalisent des institutions (État, droit, morale) qui la garantissent. Les grands hommes, en poursuivant leurs intérêts particuliers, contribuent à ce progrès. Cette conception optimiste de l'histoire, comme progrès de la liberté, distingue Hegel des conceptions cycliques ou pessimistes de l'histoire."
    },
    { 
        question: "Question n°10 : Qu'est-ce que l'histoire universelle selon Hegel ?",
        answers: [
            "le progrès dans la conscience de la liberté", 
            "une suite d'événements sans sens", 
            "le retour éternel"
        ], 
        correct: 1,
        explanation: "Hegel affirme : « l'histoire universelle est le progrès dans la conscience de la liberté. » Cette conception de l'histoire comme progrès de la liberté est au cœur de la philosophie de Hegel. L'histoire n'est pas une suite d'événements sans sens (conception sceptique) ni un éternel retour (conception cyclique), mais un processus rationnel qui conduit à la réalisation de la liberté. Ce progrès se fait par étapes : les civilisations orientales (un seul homme libre : le despote), les civilisations grecque et romaine (quelques-uns libres : les citoyens), et la civilisation germanique (tous libres : les hommes comme tels). Cette conception dialectique de l'histoire fonde l'optimisme hégélien."
    },
    { 
        question: "Question n°11 : Qu'est-ce que l'État selon Hegel ?",
        answers: [
            "la réalisation de l'Idée éthique et la marche de Dieu dans le monde", 
            "une institution oppressive", 
            "une simple association d'individus"
        ], 
        correct: 1,
        explanation: "Hegel affirme : « l'État est la réalisation de l'Idée éthique et la marche de Dieu dans le monde. » Cette conception de l'État est au cœur de la philosophie politique de Hegel. L'État n'est pas une simple association d'individus (conception libérale), ni une institution oppressive (conception anarchiste), mais la réalisation de l'Idée éthique, c'est-à-dire l'incarnation de la raison dans le monde. L'État est la « marche de Dieu dans le monde » : il est le lieu où l'Esprit se réalise, où la liberté prend corps dans des institutions. Cette conception de l'État comme réalisation de l'Idée éthique distingue Hegel des conceptions individualistes du contrat social."
    },
    { 
        question: "Question n°12 : Quelle est la méthode de Hegel dans ce passage ?",
        answers: [
            "la déduction à partir de principes a priori", 
            "la dialectique", 
            "l'observation empirique"
        ], 
        correct: 2,
        explanation: "Dans ce passage, Hegel utilise sa méthode caractéristique : la dialectique. La dialectique hégélienne consiste à penser les contradictions et à les dépasser dans une synthèse supérieure. Ici, la contradiction est entre les intérêts particuliers des individus (passions) et les fins universelles de la raison (Esprit du monde). Cette contradiction est dépassée par la ruse de la raison : la raison utilise les passions pour réaliser ses fins. Cette méthode dialectique est au cœur de la philosophie de Hegel : elle permet de penser le mouvement de l'histoire comme un processus rationnel, où les contradictions sont surmontées."
    },
    { 
        question: "Question n°13 : Quel est le rapport entre la raison et les passions chez Hegel ?",
        answers: [
            "la raison s'oppose aux passions", 
            "la raison utilise les passions", 
            "la raison est indifférente aux passions"
        ], 
        correct: 2,
        explanation: "Chez Hegel, la raison utilise les passions. Cette conception de la ruse de la raison est au cœur de la philosophie de l'histoire de Hegel : la raison universelle se sert des passions humaines (intérêts particuliers, ambitions, désirs) comme moyens pour réaliser ses propres fins (le progrès de la liberté). Les individus croient poursuivre leurs propres intérêts, mais ils réalisent en réalité les desseins de l'Esprit du monde. Cette conception dialectique de l'histoire montre comment la raison se sert des passions pour se réaliser. Elle distingue Hegel des conceptions qui opposent la raison aux passions."
    },
    { 
        question: "Question n°14 : Quelle est la conception de l'histoire chez Hegel ?",
        answers: [
            "l'histoire est un processus rationnel", 
            "l'histoire est absurde", 
            "l'histoire est un éternel retour"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'histoire est un processus rationnel : elle est le progrès dans la conscience de la liberté. Cette conception de l'histoire comme processus rationnel est au cœur de la philosophie de Hegel : l'histoire n'est pas une suite d'événements sans sens, mais le déploiement de la raison dans le temps. La raison gouverne l'histoire (ce que Hegel appelle la « ruse de la raison ») : elle utilise les passions humaines pour réaliser ses fins. Cette conception optimiste de l'histoire distingue Hegel des conceptions sceptiques (pour qui l'histoire est absurde) et cycliques (pour qui l'histoire est un éternel retour)."
    },
    { 
        question: "Question n°15 : Quel est le rapport entre l'individu et l'histoire chez Hegel ?",
        answers: [
            "l'individu fait l'histoire", 
            "l'individu est l'instrument de l'histoire", 
            "l'individu est indifférent à l'histoire"
        ], 
        correct: 2,
        explanation: "Chez Hegel, l'individu est l'instrument de l'histoire. Cette conception de l'individu comme instrument de l'Esprit du monde est au cœur de la philosophie de l'histoire de Hegel : les individus croient poursuivre leurs propres intérêts, mais ils réalisent en réalité les desseins de la raison universelle. Les grands hommes sont les instruments inconscients de l'Esprit du monde. Cette conception dialectique de l'histoire montre comment les individus sont les agents de la raison universelle. Elle distingue Hegel des conceptions individualistes de l'histoire, pour qui les individus font l'histoire par leur seule volonté."
    },
    { 
        question: "Question n°16 : Quelle est la conception de la raison chez Hegel ?",
        answers: [
            "la raison est individuelle", 
            "la raison est universelle et gouverne l'histoire", 
            "la raison est une illusion"
        ], 
        correct: 2,
        explanation: "Pour Hegel, la raison est universelle et gouverne l'histoire. Cette conception de la raison comme force universelle qui gouverne le monde est au cœur de la philosophie de Hegel : la raison n'est pas seulement une faculté individuelle, mais la substance même de l'histoire. C'est ce que Hegel appelle l'« Esprit du monde » (Weltgeist) ou la « Raison dans l'histoire ». Cette conception de la raison comme universelle et gouvernante distingue Hegel des conceptions individualistes de la raison (Descartes, Kant) et des conceptions irrationalistes de l'histoire (Nietzsche)."
    },
    { 
        question: "Question n°17 : Quel est le rapport entre la liberté et l'histoire chez Hegel ?",
        answers: [
            "la liberté est indépendante de l'histoire", 
            "la liberté se réalise dans l'histoire", 
            "la liberté est une illusion"
        ], 
        correct: 2,
        explanation: "Chez Hegel, la liberté se réalise dans l'histoire. Cette conception de la liberté comme réalisation historique est au cœur de la philosophie de Hegel : la liberté n'est pas un donné naturel (comme chez Rousseau), mais un accomplissement historique. L'histoire est le progrès dans la conscience de la liberté : les hommes prennent progressivement conscience de leur liberté et réalisent des institutions (État, droit, morale) qui la garantissent. Cette conception dialectique de la liberté distingue Hegel des conceptions individualistes (pour qui la liberté est un donné) et des conceptions existentialistes (pour qui la liberté est un projet individuel)."
    },
    { 
        question: "Question n°18 : Quelle est la conception de l'Esprit chez Hegel ?",
        answers: [
            "l'Esprit est individuel", 
            "l'Esprit est universel et se réalise dans l'histoire", 
            "l'Esprit est une illusion"
        ], 
        correct: 2,
        explanation: "Pour Hegel, l'Esprit est universel et se réalise dans l'histoire. Cette conception de l'Esprit (Geist) est au cœur de la philosophie de Hegel : l'Esprit n'est pas une substance individuelle (comme l'âme cartésienne), mais une réalité universelle qui se déploie dans l'histoire. L'Esprit se réalise à travers les individus, les peuples, les institutions : il est le sujet de l'histoire. Cette conception de l'Esprit comme universel et historique distingue Hegel des conceptions individualistes de l'esprit (Descartes) et des conceptions idéalistes (Platon). Pour Hegel, l'Esprit est le processus même de l'histoire."
    },
    { 
        question: "Question n°19 : Quel est le rapport entre la raison et l'histoire chez Hegel ?",
        answers: [
            "la raison gouverne l'histoire", 
            "la raison est indépendante de l'histoire", 
            "la raison est une illusion dans l'histoire"
        ], 
        correct: 1,
        explanation: "Chez Hegel, la raison gouverne l'histoire. Cette conception de la raison comme force qui gouverne l'histoire est au cœur de la philosophie de Hegel : l'histoire n'est pas une suite d'événements sans sens, mais le déploiement de la raison dans le temps. La raison utilise les passions humaines (ruse de la raison) pour réaliser ses fins : le progrès de la conscience de la liberté. Cette conception optimiste de l'histoire, comme progrès de la raison, distingue Hegel des conceptions sceptiques (pour qui l'histoire est absurde) et cycliques (pour qui l'histoire est un éternel retour)."
    },
    { 
        question: "Question n°20 : Quelle est la conception de l'État chez Hegel ?",
        answers: [
            "l'État est la réalisation de l'Idée éthique", 
            "l'État est une institution oppressive", 
            "l'État est une simple association d'individus"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'État est la réalisation de l'Idée éthique et la marche de Dieu dans le monde. Cette conception de l'État est au cœur de la philosophie politique de Hegel. L'État n'est pas une simple association d'individus (conception libérale), ni une institution oppressive (conception anarchiste), mais la réalisation de l'Idée éthique, c'est-à-dire l'incarnation de la raison dans le monde. L'État est la « marche de Dieu dans le monde » : il est le lieu où l'Esprit se réalise, où la liberté prend corps dans des institutions. Cette conception de l'État comme réalisation de l'Idée éthique distingue Hegel des conceptions individualistes du contrat social."
    },
    { 
        question: "Question n°21 : Quel est le rapport entre les grands hommes et l'Esprit du monde chez Hegel ?",
        answers: [
            "les grands hommes sont les instruments de l'Esprit du monde", 
            "les grands hommes s'opposent à l'Esprit du monde", 
            "les grands hommes sont indépendants de l'Esprit du monde"
        ], 
        correct: 1,
        explanation: "Chez Hegel, les grands hommes sont les instruments de l'Esprit du monde. Cette conception des grands hommes est au cœur de la philosophie de l'histoire de Hegel : les grands hommes ne sont pas des héros autonomes qui font l'histoire par leur seule volonté, mais des instruments de l'Esprit du monde. Ils croient poursuivre leurs propres intérêts, mais ils réalisent en réalité les desseins de la raison universelle. Ils sont donc des instruments inconscients : ils ne savent pas qu'ils réalisent une nécessité historique. Cette conception dialectique de l'histoire montre comment les individus sont les agents de la raison universelle."
    },
    { 
        question: "Question n°22 : Quelle est la conception de la liberté chez Hegel ?",
        answers: [
            "la liberté est un donné naturel", 
            "la liberté est un accomplissement historique", 
            "la liberté est une illusion"
        ], 
        correct: 2,
        explanation: "Pour Hegel, la liberté est un accomplissement historique. Cette conception de la liberté comme réalisation historique est au cœur de la philosophie de Hegel : la liberté n'est pas un donné naturel (comme chez Rousseau), mais un accomplissement historique. L'histoire est le progrès dans la conscience de la liberté : les hommes prennent progressivement conscience de leur liberté et réalisent des institutions (État, droit, morale) qui la garantissent. Cette conception dialectique de la liberté distingue Hegel des conceptions individualistes (pour qui la liberté est un donné) et des conceptions existentialistes (pour qui la liberté est un projet individuel)."
    },
    { 
        question: "Question n°23 : Quel est le rapport entre la raison et la liberté chez Hegel ?",
        answers: [
            "la raison est la condition de la liberté", 
            "la raison supprime la liberté", 
            "la raison est indifférente à la liberté"
        ], 
        correct: 1,
        explanation: "Chez Hegel, la raison est la condition de la liberté. Cette conception du rapport entre raison et liberté est au cœur de la philosophie de Hegel : la liberté n'est pas l'absence de contrainte (liberté négative), mais la réalisation de la raison dans l'histoire. L'histoire est le progrès dans la conscience de la liberté : les hommes prennent progressivement conscience de leur liberté et réalisent des institutions (État, droit, morale) qui la garantissent. Cette conception dialectique de la liberté distingue Hegel des conceptions individualistes (pour qui la liberté est un donné) et des conceptions négatives (pour qui la liberté est l'absence de contrainte)."
    },
    { 
        question: "Question n°24 : Quelle est la conception de l'histoire chez Hegel par rapport à la raison ?",
        answers: [
            "l'histoire est le déploiement de la raison", 
            "l'histoire est absurde", 
            "l'histoire est un éternel retour"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'histoire est le déploiement de la raison. Cette conception de l'histoire comme processus rationnel est au cœur de la philosophie de Hegel : l'histoire n'est pas une suite d'événements sans sens, mais le déploiement de la raison dans le temps. La raison gouverne l'histoire (ruse de la raison) : elle utilise les passions humaines pour réaliser ses fins (le progrès de la liberté). Cette conception optimiste de l'histoire, comme progrès de la raison, distingue Hegel des conceptions sceptiques (pour qui l'histoire est absurde) et cycliques (pour qui l'histoire est un éternel retour)."
    },
    { 
        question: "Question n°25 : Quel est le rapport entre l'État et la liberté chez Hegel ?",
        answers: [
            "l'État supprime la liberté", 
            "l'État réalise la liberté", 
            "l'État est indifférent à la liberté"
        ], 
        correct: 2,
        explanation: "Chez Hegel, l'État réalise la liberté. Cette conception de l'État comme réalisation de la liberté est au cœur de la philosophie politique de Hegel. L'État n'est pas une institution oppressive (conception anarchiste), ni une simple association d'individus (conception libérale), mais la réalisation de l'Idée éthique, c'est-à-dire l'incarnation de la raison dans le monde. L'État est le lieu où la liberté prend corps dans des institutions (droit, morale, politique). Cette conception de l'État comme réalisation de la liberté distingue Hegel des conceptions individualistes du contrat social, pour qui l'État est une limitation de la liberté."
    },
    { 
        question: "Question n°26 : Quelle est la conception de l'Esprit du monde chez Hegel ?",
        answers: [
            "l'Esprit du monde est une force universelle qui gouverne l'histoire", 
            "l'Esprit du monde est une illusion", 
            "l'Esprit du monde est individuel"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'Esprit du monde (Weltgeist) est une force universelle qui gouverne l'histoire. Cette conception de l'Esprit du monde est au cœur de la philosophie de Hegel : l'Esprit n'est pas une substance individuelle (comme l'âme cartésienne), mais une réalité universelle qui se déploie dans l'histoire. L'Esprit du monde se réalise à travers les individus, les peuples, les institutions : il est le sujet de l'histoire. Les grands hommes sont les instruments inconscients de l'Esprit du monde. Cette conception dialectique de l'Esprit distingue Hegel des conceptions individualistes de l'esprit (Descartes) et des conceptions idéalistes (Platon)."
    },
    { 
        question: "Question n°27 : Quel est le rapport entre les passions et l'histoire chez Hegel ?",
        answers: [
            "les passions sont les moyens de l'histoire", 
            "les passions sont indépendantes de l'histoire", 
            "les passions s'opposent à l'histoire"
        ], 
        correct: 1,
        explanation: "Chez Hegel, les passions sont les moyens de l'histoire. Cette conception des passions comme moyens de la raison est au cœur de la philosophie de l'histoire de Hegel : la raison universelle utilise les passions humaines (intérêts particuliers, ambitions, désirs) comme moyens pour réaliser ses propres fins (le progrès de la liberté). Les individus croient poursuivre leurs propres intérêts, mais ils réalisent en réalité les desseins de l'Esprit du monde. Cette conception dialectique de l'histoire montre comment la raison se sert des passions pour se réaliser. Elle distingue Hegel des conceptions qui opposent la raison aux passions."
    },
    { 
        question: "Question n°28 : Quelle est la conception de l'histoire chez Hegel par rapport à la liberté ?",
        answers: [
            "l'histoire est le progrès de la liberté", 
            "l'histoire est la fin de la liberté", 
            "l'histoire est indifférente à la liberté"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'histoire est le progrès de la liberté. Cette conception de l'histoire comme progrès de la liberté est au cœur de la philosophie de Hegel : l'histoire universelle est le progrès dans la conscience de la liberté. Les hommes prennent progressivement conscience de leur liberté et réalisent des institutions (État, droit, morale) qui la garantissent. Cette conception optimiste de l'histoire, comme progrès de la liberté, distingue Hegel des conceptions cycliques (pour qui l'histoire est un éternel retour) et des conceptions pessimistes (pour qui l'histoire est une décadence)."
    },
    { 
        question: "Question n°29 : Quel est le rapport entre la raison et l'État chez Hegel ?",
        answers: [
            "l'État est la réalisation de la raison", 
            "l'État s'oppose à la raison", 
            "l'État est indépendant de la raison"
        ], 
        correct: 1,
        explanation: "Chez Hegel, l'État est la réalisation de la raison. Cette conception de l'État comme réalisation de la raison est au cœur de la philosophie politique de Hegel. L'État n'est pas une institution oppressive (conception anarchiste), ni une simple association d'individus (conception libérale), mais la réalisation de l'Idée éthique, c'est-à-dire l'incarnation de la raison dans le monde. L'État est la « marche de Dieu dans le monde » : il est le lieu où l'Esprit se réalise, où la liberté prend corps dans des institutions. Cette conception de l'État comme réalisation de la raison distingue Hegel des conceptions individualistes du contrat social."
    },
    { 
        question: "Question n°30 : Quelle est la conception de la ruse de la raison chez Hegel ?",
        answers: [
            "la raison se sert des passions pour réaliser ses fins", 
            "la raison est trompée par les passions", 
            "la raison est indifférente aux passions"
        ], 
        correct: 1,
        explanation: "Pour Hegel, la ruse de la raison consiste en ce que la raison se sert des passions pour réaliser ses fins. Cette conception de la ruse de la raison est au cœur de la philosophie de l'histoire de Hegel : la raison universelle laisse agir les passions humaines (intérêts particuliers, ambitions, désirs) pour réaliser ses propres fins (le progrès de la liberté). Les individus croient poursuivre leurs propres intérêts, mais ils réalisent en réalité les desseins de l'Esprit du monde. Cette conception dialectique de l'histoire montre comment la raison se sert des passions pour se réaliser. Elle distingue Hegel des conceptions qui opposent la raison aux passions."
    },
    { 
        question: "Question n°31 : Quel est le rapport entre l'individu et la raison chez Hegel ?",
        answers: [
            "l'individu est l'instrument de la raison", 
            "l'individu est indépendant de la raison", 
            "l'individu s'oppose à la raison"
        ], 
        correct: 1,
        explanation: "Chez Hegel, l'individu est l'instrument de la raison. Cette conception de l'individu comme instrument de la raison universelle est au cœur de la philosophie de l'histoire de Hegel : les individus croient poursuivre leurs propres intérêts, mais ils réalisent en réalité les desseins de la raison universelle. Les grands hommes sont les instruments inconscients de l'Esprit du monde. Cette conception dialectique de l'histoire montre comment les individus sont les agents de la raison universelle. Elle distingue Hegel des conceptions individualistes de l'histoire, pour qui les individus font l'histoire par leur seule volonté."
    },
    { 
        question: "Question n°32 : Quelle est la conception de l'État chez Hegel par rapport à la liberté ?",
        answers: [
            "l'État réalise la liberté", 
            "l'État supprime la liberté", 
            "l'État est indifférent à la liberté"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'État réalise la liberté. Cette conception de l'État comme réalisation de la liberté est au cœur de la philosophie politique de Hegel. L'État n'est pas une institution oppressive (conception anarchiste), ni une simple association d'individus (conception libérale), mais la réalisation de l'Idée éthique, c'est-à-dire l'incarnation de la raison dans le monde. L'État est le lieu où la liberté prend corps dans des institutions (droit, morale, politique). Cette conception de l'État comme réalisation de la liberté distingue Hegel des conceptions individualistes du contrat social, pour qui l'État est une limitation de la liberté."
    },
    { 
        question: "Question n°33 : Quel est le rapport entre la raison et l'universel chez Hegel ?",
        answers: [
            "la raison est universelle", 
            "la raison est particulière", 
            "la raison est individuelle"
        ], 
        correct: 1,
        explanation: "Chez Hegel, la raison est universelle. Cette conception de la raison comme universelle est au cœur de la philosophie de Hegel : la raison n'est pas seulement une faculté individuelle, mais la substance même de l'histoire. C'est ce que Hegel appelle l'« Esprit du monde » (Weltgeist) ou la « Raison dans l'histoire ». Cette conception de la raison comme universelle distingue Hegel des conceptions individualistes de la raison (Descartes, Kant). Pour Hegel, la raison se réalise dans l'histoire à travers les individus, les peuples, les institutions."
    },
    { 
        question: "Question n°34 : Quelle est la conception de l'histoire chez Hegel par rapport à la raison ?",
        answers: [
            "l'histoire est le déploiement de la raison", 
            "l'histoire est absurde", 
            "l'histoire est un éternel retour"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'histoire est le déploiement de la raison. Cette conception de l'histoire comme processus rationnel est au cœur de la philosophie de Hegel : l'histoire n'est pas une suite d'événements sans sens, mais le déploiement de la raison dans le temps. La raison gouverne l'histoire (ruse de la raison) : elle utilise les passions humaines pour réaliser ses fins (le progrès de la liberté). Cette conception optimiste de l'histoire, comme progrès de la raison, distingue Hegel des conceptions sceptiques (pour qui l'histoire est absurde) et cycliques (pour qui l'histoire est un éternel retour)."
    },
    { 
        question: "Question n°35 : Quel est le rapport entre les grands hommes et l'histoire chez Hegel ?",
        answers: [
            "les grands hommes sont les instruments de l'histoire", 
            "les grands hommes font l'histoire", 
            "les grands hommes sont indifférents à l'histoire"
        ], 
        correct: 1,
        explanation: "Chez Hegel, les grands hommes sont les instruments de l'histoire. Cette conception des grands hommes comme instruments de l'Esprit du monde est au cœur de la philosophie de l'histoire de Hegel : les grands hommes ne sont pas des héros autonomes qui font l'histoire par leur seule volonté, mais des instruments de l'Esprit du monde. Ils croient poursuivre leurs propres intérêts, mais ils réalisent en réalité les desseins de la raison universelle. Ils sont donc des instruments inconscients : ils ne savent pas qu'ils réalisent une nécessité historique. Cette conception dialectique de l'histoire montre comment les individus sont les agents de la raison universelle."
    },
    { 
        question: "Question n°36 : Quelle est la conception de l'État chez Hegel par rapport à la raison ?",
        answers: [
            "l'État est la réalisation de la raison", 
            "l'État s'oppose à la raison", 
            "l'État est indépendant de la raison"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'État est la réalisation de la raison. Cette conception de l'État comme réalisation de la raison est au cœur de la philosophie politique de Hegel. L'État n'est pas une institution oppressive (conception anarchiste), ni une simple association d'individus (conception libérale), mais la réalisation de l'Idée éthique, c'est-à-dire l'incarnation de la raison dans le monde. L'État est la « marche de Dieu dans le monde » : il est le lieu où l'Esprit se réalise, où la liberté prend corps dans des institutions. Cette conception de l'État comme réalisation de la raison distingue Hegel des conceptions individualistes du contrat social."
    },
    { 
        question: "Question n°37 : Quel est le rapport entre la raison et l'histoire chez Hegel ?",
        answers: [
            "la raison gouverne l'histoire", 
            "la raison est indépendante de l'histoire", 
            "la raison est une illusion dans l'histoire"
        ], 
        correct: 1,
        explanation: "Chez Hegel, la raison gouverne l'histoire. Cette conception de la raison comme force qui gouverne l'histoire est au cœur de la philosophie de Hegel : l'histoire n'est pas une suite d'événements sans sens, mais le déploiement de la raison dans le temps. La raison utilise les passions humaines (ruse de la raison) pour réaliser ses fins : le progrès de la conscience de la liberté. Cette conception optimiste de l'histoire, comme progrès de la raison, distingue Hegel des conceptions sceptiques (pour qui l'histoire est absurde) et cycliques (pour qui l'histoire est un éternel retour)."
    },
    { 
        question: "Question n°38 : Quelle est la conception de la liberté chez Hegel par rapport à l'histoire ?",
        answers: [
            "la liberté se réalise dans l'histoire", 
            "la liberté est indépendante de l'histoire", 
            "la liberté est une illusion"
        ], 
        correct: 1,
        explanation: "Pour Hegel, la liberté se réalise dans l'histoire. Cette conception de la liberté comme réalisation historique est au cœur de la philosophie de Hegel : la liberté n'est pas un donné naturel (comme chez Rousseau), mais un accomplissement historique. L'histoire est le progrès dans la conscience de la liberté : les hommes prennent progressivement conscience de leur liberté et réalisent des institutions (État, droit, morale) qui la garantissent. Cette conception dialectique de la liberté distingue Hegel des conceptions individualistes (pour qui la liberté est un donné) et des conceptions existentialistes (pour qui la liberté est un projet individuel)."
    },
    { 
        question: "Question n°39 : Quel est le rapport entre la raison et la ruse chez Hegel ?",
        answers: [
            "la raison utilise la ruse pour réaliser ses fins", 
            "la raison est trompée par la ruse", 
            "la raison est indifférente à la ruse"
        ], 
        correct: 1,
        explanation: "Chez Hegel, la raison utilise la ruse pour réaliser ses fins. Cette conception de la ruse de la raison est au cœur de la philosophie de l'histoire de Hegel : la raison universelle laisse agir les passions humaines (intérêts particuliers, ambitions, désirs) pour réaliser ses propres fins (le progrès de la liberté). Les individus croient poursuivre leurs propres intérêts, mais ils réalisent en réalité les desseins de l'Esprit du monde. Cette conception dialectique de l'histoire montre comment la raison se sert des passions pour se réaliser. Elle distingue Hegel des conceptions qui opposent la raison aux passions."
    },
    { 
        question: "Question n°40 : Quelle est la conception de l'Esprit chez Hegel par rapport à l'histoire ?",
        answers: [
            "l'Esprit se réalise dans l'histoire", 
            "l'Esprit est indépendant de l'histoire", 
            "l'Esprit est une illusion"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'Esprit se réalise dans l'histoire. Cette conception de l'Esprit comme se réalisant dans l'histoire est au cœur de la philosophie de Hegel : l'Esprit n'est pas une substance individuelle (comme l'âme cartésienne), mais une réalité universelle qui se déploie dans l'histoire. L'Esprit se réalise à travers les individus, les peuples, les institutions : il est le sujet de l'histoire. Les grands hommes sont les instruments inconscients de l'Esprit du monde. Cette conception dialectique de l'Esprit distingue Hegel des conceptions individualistes de l'esprit (Descartes) et des conceptions idéalistes (Platon)."
    },
    { 
        question: "Question n°41 : Quel est le rapport entre l'État et l'Esprit chez Hegel ?",
        answers: [
            "l'État est la réalisation de l'Esprit", 
            "l'État s'oppose à l'Esprit", 
            "l'État est indépendant de l'Esprit"
        ], 
        correct: 1,
        explanation: "Chez Hegel, l'État est la réalisation de l'Esprit. Cette conception de l'État comme réalisation de l'Esprit est au cœur de la philosophie politique de Hegel. L'État n'est pas une institution oppressive (conception anarchiste), ni une simple association d'individus (conception libérale), mais la réalisation de l'Idée éthique, c'est-à-dire l'incarnation de l'Esprit dans le monde. L'État est la « marche de Dieu dans le monde » : il est le lieu où l'Esprit se réalise, où la liberté prend corps dans des institutions. Cette conception de l'État comme réalisation de l'Esprit distingue Hegel des conceptions individualistes du contrat social."
    },
    { 
        question: "Question n°42 : Quelle est la conception de l'histoire chez Hegel par rapport à l'Esprit ?",
        answers: [
            "l'histoire est le déploiement de l'Esprit", 
            "l'histoire est absurde", 
            "l'histoire est un éternel retour"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'histoire est le déploiement de l'Esprit. Cette conception de l'histoire comme processus de l'Esprit est au cœur de la philosophie de Hegel : l'histoire n'est pas une suite d'événements sans sens, mais le déploiement de l'Esprit dans le temps. L'Esprit se réalise à travers les individus, les peuples, les institutions : il est le sujet de l'histoire. Cette conception optimiste de l'histoire, comme progrès de l'Esprit, distingue Hegel des conceptions sceptiques (pour qui l'histoire est absurde) et cycliques (pour qui l'histoire est un éternel retour)."
    },
    { 
        question: "Question n°43 : Quel est le rapport entre la liberté et l'Esprit chez Hegel ?",
        answers: [
            "la liberté est la réalisation de l'Esprit", 
            "la liberté s'oppose à l'Esprit", 
            "la liberté est indépendante de l'Esprit"
        ], 
        correct: 1,
        explanation: "Chez Hegel, la liberté est la réalisation de l'Esprit. Cette conception de la liberté comme réalisation de l'Esprit est au cœur de la philosophie de Hegel : la liberté n'est pas un donné naturel, mais un accomplissement historique de l'Esprit. L'histoire est le progrès dans la conscience de la liberté : les hommes prennent progressivement conscience de leur liberté et réalisent des institutions (État, droit, morale) qui la garantissent. Cette conception dialectique de la liberté distingue Hegel des conceptions individualistes (pour qui la liberté est un donné) et des conceptions existentialistes (pour qui la liberté est un projet individuel)."
    },
    { 
        question: "Question n°44 : Quelle est la conception de l'État chez Hegel par rapport à l'histoire ?",
        answers: [
            "l'État est la réalisation de l'Idée éthique dans l'histoire", 
            "l'État est indépendant de l'histoire", 
            "l'État s'oppose à l'histoire"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'État est la réalisation de l'Idée éthique dans l'histoire. Cette conception de l'État comme réalisation de l'Idée éthique est au cœur de la philosophie politique de Hegel. L'État n'est pas une institution oppressive (conception anarchiste), ni une simple association d'individus (conception libérale), mais la réalisation de l'Idée éthique, c'est-à-dire l'incarnation de la raison dans le monde. L'État est la « marche de Dieu dans le monde » : il est le lieu où l'Esprit se réalise, où la liberté prend corps dans des institutions. Cette conception de l'État comme réalisation de l'Idée éthique distingue Hegel des conceptions individualistes du contrat social."
    },
    { 
        question: "Question n°45 : Quel est le rapport entre la raison et la liberté chez Hegel ?",
        answers: [
            "la raison réalise la liberté dans l'histoire", 
            "la raison supprime la liberté", 
            "la raison est indifférente à la liberté"
        ], 
        correct: 1,
        explanation: "Chez Hegel, la raison réalise la liberté dans l'histoire. Cette conception du rapport entre raison et liberté est au cœur de la philosophie de Hegel : la raison gouverne l'histoire (ruse de la raison) pour réaliser ses fins, qui sont le progrès de la conscience de la liberté. L'histoire est le progrès dans la conscience de la liberté : les hommes prennent progressivement conscience de leur liberté et réalisent des institutions (État, droit, morale) qui la garantissent. Cette conception dialectique de la liberté distingue Hegel des conceptions individualistes (pour qui la liberté est un donné) et des conceptions négatives (pour qui la liberté est l'absence de contrainte)."
    },
    { 
        question: "Question n°46 : Quelle est la conception de l'Esprit du monde chez Hegel par rapport à l'histoire ?",
        answers: [
            "l'Esprit du monde gouverne l'histoire", 
            "l'Esprit du monde est indépendant de l'histoire", 
            "l'Esprit du monde est une illusion"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'Esprit du monde gouverne l'histoire. Cette conception de l'Esprit du monde (Weltgeist) comme force qui gouverne l'histoire est au cœur de la philosophie de Hegel : l'Esprit n'est pas une substance individuelle (comme l'âme cartésienne), mais une réalité universelle qui se déploie dans l'histoire. L'Esprit du monde se réalise à travers les individus, les peuples, les institutions : il est le sujet de l'histoire. Les grands hommes sont les instruments inconscients de l'Esprit du monde. Cette conception dialectique de l'Esprit distingue Hegel des conceptions individualistes de l'esprit (Descartes) et des conceptions idéalistes (Platon)."
    },
    { 
        question: "Question n°47 : Quel est le rapport entre la raison et les individus chez Hegel ?",
        answers: [
            "la raison utilise les individus pour réaliser ses fins", 
            "la raison est indépendante des individus", 
            "la raison s'oppose aux individus"
        ], 
        correct: 1,
        explanation: "Chez Hegel, la raison utilise les individus pour réaliser ses fins. Cette conception de la ruse de la raison est au cœur de la philosophie de l'histoire de Hegel : la raison universelle laisse agir les passions humaines (intérêts particuliers, ambitions, désirs) pour réaliser ses propres fins (le progrès de la liberté). Les individus croient poursuivre leurs propres intérêts, mais ils réalisent en réalité les desseins de l'Esprit du monde. Cette conception dialectique de l'histoire montre comment la raison se sert des individus pour se réaliser. Elle distingue Hegel des conceptions individualistes de l'histoire, pour qui les individus font l'histoire par leur seule volonté."
    },
    { 
        question: "Question n°48 : Quelle est la conception de la liberté chez Hegel par rapport à l'État ?",
        answers: [
            "l'État réalise la liberté", 
            "l'État supprime la liberté", 
            "l'État est indifférent à la liberté"
        ], 
        correct: 1,
        explanation: "Pour Hegel, l'État réalise la liberté. Cette conception de l'État comme réalisation de la liberté est au cœur de la philosophie politique de Hegel. L'État n'est pas une institution oppressive (conception anarchiste), ni une simple association d'individus (conception libérale), mais la réalisation de l'Idée éthique, c'est-à-dire l'incarnation de la raison dans le monde. L'État est le lieu où la liberté prend corps dans des institutions (droit, morale, politique). Cette conception de l'État comme réalisation de la liberté distingue Hegel des conceptions individualistes du contrat social, pour qui l'État est une limitation de la liberté."
    },
    { 
        question: "Question n°49 : Quel est le rapport entre la raison et l'histoire chez Hegel par rapport à la liberté ?",
        answers: [
            "la raison gouverne l'histoire pour réaliser la liberté", 
            "la raison est indépendante de l'histoire", 
            "la raison est une illusion dans l'histoire"
        ], 
        correct: 1,
        explanation: "Chez Hegel, la raison gouverne l'histoire pour réaliser la liberté. Cette conception du rapport entre raison, histoire et liberté est au cœur de la philosophie de Hegel : la raison gouverne l'histoire (ruse de la raison) pour réaliser ses fins, qui sont le progrès de la conscience de la liberté. L'histoire est le progrès dans la conscience de la liberté : les hommes prennent progressivement conscience de leur liberté et réalisent des institutions (État, droit, morale) qui la garantissent. Cette conception optimiste de l'histoire, comme progrès de la liberté, distingue Hegel des conceptions sceptiques et cycliques."
    },
    { 
        question: "Question n°50 : En quoi ce texte de Hegel est-il représentatif de sa philosophie de l'histoire ?",
        answers: [
            "il montre la ruse de la raison et le rôle des grands hommes", 
            "il montre la conception de l'État comme réalisation de l'Idée éthique", 
            "les deux réponses sont correctes"
        ], 
        correct: 3,
        explanation: "Ce texte de La Raison dans l'Histoire est représentatif de la philosophie de l'histoire de Hegel à plusieurs égards. D'abord, il montre la ruse de la raison, qui utilise les passions humaines pour réaliser ses fins. Ensuite, il montre le rôle des grands hommes, qui sont les instruments inconscients de l'Esprit du monde. Enfin, il montre la conception de l'État comme réalisation de l'Idée éthique et la marche de Dieu dans le monde. Ce texte condense ainsi les thèmes majeurs de la philosophie de l'histoire de Hegel : ruse de la raison, Esprit du monde, progrès de la liberté, rôle des grands hommes, réalisation de l'Idée éthique dans l'État."
    }
];

// ============================================
// CARTE MENTALE
// ============================================

window.carte = {
    nodes: [
        { key: 0, parent: null, text: "La ruse de la raison" },
        
        // Branche 1 : La ruse de la raison
        { key: 1, parent: 0, text: "La ruse de la raison" },
        { key: 2, parent: 1, text: "[1] Laisse agir les passions" },
        { key: 3, parent: 1, text: "[1] Les agents réalisent ses fins sans le savoir" },
        { key: 4, parent: 1, text: "[3] Derrière le théâtre apparent, la raison travaille" },
        
        // Branche 2 : Les individus et l'histoire
        { key: 5, parent: 0, text: "Individus et histoire" },
        { key: 6, parent: 5, text: "[2] Les individus poursuivent leurs intérêts particuliers" },
        { key: 7, parent: 5, text: "[2] Mais quelque chose de plus se produit" },
        { key: 8, parent: 5, text: "[4] Exemple de César" },
        { key: 9, parent: 8, text: "[4] Poursuit son pouvoir personnel" },
        { key: 10, parent: 8, text: "[4] Abat la République romaine" },
        { key: 11, parent: 8, text: "[4] Accomplit une nécessité historique" },
        
        // Branche 3 : Les grands hommes
        { key: 12, parent: 0, text: "Les grands hommes", dir: "left" },
        { key: 13, parent: 12, text: "[5] Instruments inconscients de l'Esprit du monde" },
        { key: 14, parent: 12, text: "[6] Paient le prix de leur grandeur" },
        { key: 15, parent: 12, text: "[6] Par le malheur et la solitude" },
        { key: 16, parent: 12, text: "[7] Le résultat de leur action est l'avancement de la conscience de la liberté" },
        
        // Branche 4 : L'histoire universelle
        { key: 17, parent: 0, text: "L'histoire universelle", dir: "left" },
        { key: 18, parent: 17, text: "[8] Le progrès dans la conscience de la liberté" },
        
        // Branche 5 : L'État
        { key: 19, parent: 0, text: "L'État", dir: "left" },
        { key: 20, parent: 19, text: "[9] Réalisation de l'Idée éthique" },
        { key: 21, parent: 19, text: "[9] Marche de Dieu dans le monde" },
        { key: 22, parent: 19, text: "[9] Lieu où l'Esprit se réalise" },
    ],
};

// ============================================
// DONNÉES POUR L'APPLICATION "EXPLICATION DE TEXTE"
// ============================================

window.textes = [
	{
		contenu: window.philosophyData.texte,
		source: window.philosophyData.source,
		reponses: {
			origine: window.philosophyData.source,
			theme: "La liberté",
			these: "La ruse de la raison consiste à laisser agir les passions pour que les agents réalisent ses fins sans le savoir : derrière le théâtre apparent des conflits, la raison travaille, de sorte que les grands hommes, comme César, sont les instruments inconscients de l'Esprit du monde et que l'histoire universelle est le progrès dans la conscience de la liberté, l'État étant la réalisation de l'Idée éthique",
			interet: "Ce texte montre que la liberté n'est pas un donné naturel ni une affaire purement individuelle, mais un accomplissement historique : en faisant de l'histoire le progrès de la conscience de la liberté et de l'État le lieu où cette liberté se réalise, Hegel substitue à la conception d'une liberté subjective et abstraite une conception concrète et rationnelle, où les passions individuelles elles-mêmes servent, sans le savoir, l'avènement de la liberté",
			problematique: "L'histoire n'est-elle qu'un chaos de passions et de conflits où les individus poursuivent aveuglément leurs intérêts particuliers, ou bien la raison y gouverne-t-elle par ruse, de sorte que ces passions réalisent sans le savoir le progrès de la conscience de la liberté et que l'État en soit la réalisation effective ?"
		}
	}
];

// ============================================
// APP : ALGORIGRAMME
// ------------------------------------------------------------
// BLOC RÉÉCRIT AUTOMATIQUEMENT PAR L'ÉDITEUR LORS D'UN EXPORT.
// Ne rien ajouter APRÈS ce bloc : un export ne conserverait que
// ce qui le précède + le bloc régénéré.
// Le nom de la variable doit commencer par « algorigramme ».
// ============================================

window.algorigramme = {
	"nodeDataArray": [
		{
			"key": "start",
			"text": "DÉBUT\n[1] La ruse de la raison :\nlaisser agir les passions\npour réaliser ses fins",
			"loc": "-970.43 371.56",
			"category": "ellipse",
			"color": "#74b9ff",
			"borderColor": "#286DB3",
			"width": 260,
			"height": 100,
			"revealed": true
		},
		{
			"key": "dec1",
			"text": "Qui agit,\net pour quoi ?",
			"loc": "-696.87 371.56",
			"category": "losange",
			"color": "#ffeaa7",
			"borderColor": "#C9A227",
			"width": 220,
			"height": 110,
			"revealed": true
		},
		{
			"key": "opIndiv",
			"text": "[2] Les individus :\npoursuivent leurs\nintérêts particuliers",
			"loc": "-818.16 542.9",
			"category": "rectangle",
			"color": "#a3bffa",
			"borderColor": "#2E5296",
			"width": 220,
			"height": 80,
			"revealed": true
		},
		{
			"key": "opRaison",
			"text": "[2-3] La raison :\ntravaille derrière le théâtre\napparent des passions",
			"loc": "-577.69 543.05",
			"category": "rectangle",
			"color": "#a3bffa",
			"borderColor": "#2E5296",
			"width": 240,
			"height": 80,
			"revealed": true
		},
		{
			"key": "conv1",
			"text": "[2] Quelque chose de plus\nse produit grâce à leur action :\nles agents réalisent les fins\nde la raison sans le savoir",
			"loc": "-577.69 655.19",
			"category": "rectangle",
			"color": "#55efc4",
			"borderColor": "#09A378",
			"width": 300,
			"height": 90,
			"revealed": true
		},
		{
			"key": "exemple",
			"text": "[4] EXEMPLE — César :\npoursuit son pouvoir personnel\n→ abat la République romaine\n→ accomplit une nécessité historique",
			"loc": "-577.69 772.37",
			"category": "rectangle",
			"color": "#f6e58d",
			"borderColor": "#AA9941",
			"width": 300,
			"height": 100,
			"revealed": true
		},
		{
			"key": "statut",
			"text": "[5] PAR CONSÉQUENT :\nles grands hommes sont les\ninstruments inconscients\nde l'Esprit du monde",
			"loc": "-577.69 890.35",
			"category": "rectangle",
			"color": "#55efc4",
			"borderColor": "#09A378",
			"width": 300,
			"height": 90,
			"revealed": true
		},
		{
			"key": "dec2",
			"text": "Quel est le bilan\nde leur action ?",
			"loc": "-142.39 371.56",
			"category": "losange",
			"color": "#ffeaa7",
			"borderColor": "#C9A227",
			"width": 240,
			"height": 110,
			"revealed": true
		},
		{
			"key": "cout",
			"text": "[6] TOUTEFOIS — le coût :\nmalheur et solitude\npour les grands hommes",
			"loc": "-266.78 547.7",
			"category": "rectangle",
			"color": "#ff6b6b",
			"borderColor": "#B31F1F",
			"width": 240,
			"height": 80,
			"revealed": true
		},
		{
			"key": "resultat",
			"text": "[7] EN REVANCHE — le résultat :\nl'avancement de la conscience\nde la liberté",
			"loc": "-17.56 547.7",
			"category": "rectangle",
			"color": "#55efc4",
			"borderColor": "#09A378",
			"width": 240,
			"height": 80,
			"revealed": true
		},
		{
			"key": "concl1",
			"text": "[8] DONC : l'histoire universelle\nest le progrès dans\nla conscience de la liberté",
			"loc": "-140.89 698.41",
			"category": "rectangle",
			"color": "#55efc4",
			"borderColor": "#09A378",
			"width": 300,
			"height": 90,
			"revealed": true
		},
		{
			"key": "concl2",
			"text": "[9] FINALEMENT :\nl'État est la réalisation\nde l'Idée éthique\net la marche de Dieu dans le monde",
			"loc": "-140.89 817.64",
			"category": "rectangle",
			"color": "#f6e58d",
			"borderColor": "#AA9941",
			"width": 300,
			"height": 100,
			"revealed": true
		},
		{
			"key": "end",
			"text": "FIN\nL'Esprit se réalise\ndans l'histoire :\nla liberté progresse\njusque dans l'État",
			"loc": "172.05 817.64",
			"category": "ellipse",
			"color": "#74b9ff",
			"borderColor": "#286DB3",
			"width": 260,
			"height": 120,
			"revealed": true
		}
	],
	"linkDataArray": [
		{
			"from": "start",
			"to": "dec1",
			"fromSide": "right",
			"toSide": "left"
		},
		{
			"from": "dec1",
			"to": "opIndiv",
			"fromSide": "bottom",
			"toSide": "top"
		},
		{
			"from": "dec1",
			"to": "opRaison",
			"fromSide": "bottom",
			"toSide": "top"
		},
		{
			"from": "opRaison",
			"to": "conv1",
			"fromSide": "bottom",
			"toSide": "top"
		},
		{
			"from": "conv1",
			"to": "exemple",
			"fromSide": "bottom",
			"toSide": "top"
		},
		{
			"from": "exemple",
			"to": "statut",
			"fromSide": "bottom",
			"toSide": "top"
		},
		{
			"from": "dec1",
			"to": "dec2",
			"fromSide": "right",
			"toSide": "left"
		},
		{
			"from": "dec2",
			"to": "cout",
			"fromSide": "bottom",
			"toSide": "top"
		},
		{
			"from": "dec2",
			"to": "resultat",
			"fromSide": "bottom",
			"toSide": "top"
		},
		{
			"from": "cout",
			"to": "concl1",
			"fromSide": "bottom",
			"toSide": "top"
		},
		{
			"from": "resultat",
			"to": "concl1",
			"fromSide": "bottom",
			"toSide": "top"
		},
		{
			"from": "concl1",
			"to": "concl2",
			"fromSide": "bottom",
			"toSide": "top"
		},
		{
			"from": "concl2",
			"to": "end",
			"fromSide": "right",
			"toSide": "left"
		}
	]
};
