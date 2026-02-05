 function toggleTheme() {
            const body = document.body;
            body.classList.toggle('light-theme');
            const icon = document.querySelector('.theme-toggle i');
            if(body.classList.contains('light-theme')){ 
                icon.classList.replace('fa-sun', 'fa-moon'); 
                localStorage.setItem('theme', 'light'); 
            } else { 
                icon.classList.replace('fa-moon', 'fa-sun'); 
                localStorage.setItem('theme', 'dark'); 
            }
        }
        if(localStorage.getItem('theme') === 'light') { 
            document.body.classList.add('light-theme'); 
            document.querySelector('.theme-toggle i').classList.replace('fa-sun', 'fa-moon'); 
        }

        function agendarTattoo() {
            const nome = document.getElementById('clientName').value;
            const estilo = document.getElementById('styleSelect').value;
            const tamanho = document.getElementById('sizeInput').value;
            const local = document.getElementById('bodyPartInput').value;
            const ideia = document.getElementById('ideaInput').value;

            if(!nome || !local) { alert("Por favor, preencha pelo menos seu nome e local do corpo."); return; }

            const mensagem = `Salve! Gostaria de fazer um orçamento de tattoo.%0A%0A*Nome:* ${nome}%0A*Estilo:* ${estilo}%0A*Local do corpo:* ${local}%0A*Tamanho Aprox:* ${tamanho}%0A%0A*Ideia:* ${ideia}%0A%0AAguardo retorno!`;
            
            window.open(`https://wa.me/5551981029643?text=${mensagem}`, '_blank');
        }