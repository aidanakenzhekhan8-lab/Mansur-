function sendCongratulation() {
    // Мансұрдың WhatsApp нөмірі (халықаралық форматта, плюссіз)
    const phoneNumber = "+77758612108"; 
    
    // Дайын құттықтау мәтіні
    const message = "Мансұр, туған күніңмен! Саған зор денсаулық, қажымас қайрат, ұзақ ғұмыр тілеймін! Тілек сайтың өте әдемі екен! 🎉🎂🎁";
    
    // WhatsApp-қа сілтеме жасап, жаңа терезеде ашу
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}
