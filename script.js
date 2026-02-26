//Criação de uma timeline do GSAP com animações sincronizadas com o scrool
var tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".two",
        start: "0% 95%",
        end: "70% 50%",
        scrub: true
    },
})

tl.to(
    '#fanta',
    {
        top:'120%', //move o elemento do id fanta para 120% do topo
        left: '0%',
    },
    'orange'
); //nomeando estre trecho de animação como 'orange' para sicronização

tl.to(
    '#laranja-cortada',
    {
        top: '160%',
        left: '23%',
    },
    'orange'
);

tl.to(
    '#laranja',
    {
        width:'15%',
        top: '160%',
        right: '10%',
    },
    'orange'
);



tl.to(
    '#folha',
    {
        top:'110%',
        rotate:'530deg',
        left:'70%',
    },
    'orange'
);

tl.to(
    '#folha2',
    {
        top:'110%',
        rotate:'530deg',
        left:'0%',
    },
    'orange'
);


//criando outra timeline

var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".three",
        start: "0% 95%",
        end: "20% 50%",
        scrub: true
    },
})

tl2.from(
    '.lemon1',
    {
        rotate:'-90deg',
        left:'-100%',
        top:'110%',
    },
    'ca'
);

tl2.from(
    '#cocacola',
    {
        rotate:'-90deg',
        top:'110%',
        left:'-100%',
    },
    'ca'
);

tl2.from(
    '.lemon2',
    {
        rotate:'90deg',
        left:'100%',
        top:'110%',
    },
    'ca'
);

tl2.from(
    '#pepsi',
    {
        rotate:'90deg',
        top:'100%',
        left:'100%',
    },
    'ca'
);

tl2.to(
    '#laranja-cortada',
    {
        width:'18%',
        left: '42%',
        top: '204%',
    },
    'ca'
);

tl2.to(
    '#fanta',
    {
        width:'32%',
        left: '34%',
        top: '210%',
    },
    'ca'
)