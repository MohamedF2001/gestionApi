const mongoose = require('mongoose');

// 🔗 Remplacez par votre URI MongoDB
const MONGODB_URI = 'mongodb+srv://MoussF:mohamed2001@cluster0.rde6y.mongodb.net/gestion?retryWrites=true&w=majority'; // ou votre URI

async function fixIndex() {
  try {
    console.log('🔄 Connexion à MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connecté à MongoDB');

    const db = mongoose.connection.db;
    const collection = db.collection('libelles');

    // Lister tous les index existants
    console.log('\n📋 Index actuels:');
    const indexes = await collection.indexes();
    console.log(indexes);

    // Supprimer l'index unique sur 'libelle'
    console.log('\n🗑️ Suppression de l\'index unique sur "libelle"...');
    
    try {
      await collection.dropIndex('libelle_1');
      console.log('✅ Index "libelle_1" supprimé avec succès');
    } catch (error) {
      if (error.codeName === 'IndexNotFound') {
        console.log('ℹ️ Index "libelle_1" n\'existe pas (déjà supprimé)');
      } else {
        throw error;
      }
    }

    // Vérifier les index restants
    console.log('\n📋 Index après suppression:');
    const newIndexes = await collection.indexes();
    console.log(newIndexes);

    console.log('\n✅ Migration terminée avec succès!');
    console.log('👉 Vous pouvez maintenant redémarrer votre serveur');
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

fixIndex();