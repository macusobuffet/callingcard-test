document.addEventListener('DOMContentLoaded', function () {
    generateDesktopMenu();
    generateMobilMenu();
    setActiveMenu();
});

var menuItems = [
    {
        label: 'BASTIANN',
        subItems: [
            {text: 'meinerseits', link: '1-01-meinerseits-kontakt.html'},
            {text: 'Kontakt', link: '1-01-meinerseits-kontakt.html#kontakt'},
            {text: 'Agenda', link: '1-02-agenda.html'}
        ]
    },
    {
        label: 'painted',
        subItems: [
            {text: 'Elefantul', link: '2-01-elefantul.html'},
            {text: 'Sweet Courage', link: '2-02-sweet-courage.html'},
            {text: 'Dancing Trees', link: '2-03-dancing-trees.html'},
            {text: 'Drunken Flowers', link: '2-04-drunken-flowers.html'},
            {text: 'Matrozul', link: '2-05-matrozul.html'},
            {text: 'Gargano', link: '2-06-gargano.html'},
            {text: 'Kumara', link: '2-07-kumara.html'},
            {text: 'Dada Love Migration (1)', link: '2-08-dada.html'},
            {text: 'Dada Love Migration (2)', link: '2-09-dada.html'}
        ]
    },
    {
        label: 'printed',
        subItems: [
            {text: 'Amour Public', link: '3-1-amour-public.html'},
            {text: 'Brunnenkinder', link: '3-2-brunnenkinder.html'},
            {text: 'Elefantul', link: '3-3-elefantul.html'},
            {text: 'Les affiches', link: '3-4-les-affiches.html'}
        ]
    },
    {
        label: 'trusted',
        subItems: [
            {text: 'Küchentisch', link: '4-1-kuechentisch.html'},
            {text: 'Tintenfass', link: '4-2-tintenfass.html'}
        ]
    },
    {
        label: 'embraced',
        subItems: [
            {text: 'Porto Ciresul', link: '5-1-porto-ciresul.html'},
            {text: 'Pepito', link: '5-2-pepito.html'},
            {text: 'Marco Vallati', link: '5-3-marco-vallati.html'}
        ]
    }
];

function generateDesktopMenu() {
    var navContainer = document.querySelector('#dNav .nav-container nav');
    var ulElement = document.createElement('ul');
    ulElement.classList.add('nav-list');


    menuItems.forEach(function (menuItem) {
        var liElement = document.createElement('li');
        var aElement = document.createElement('a');
        aElement.href = '#!';
        aElement.textContent = menuItem.label;
        liElement.appendChild(aElement);

        if (menuItem.subItems && menuItem.subItems.length > 0) {
            var subUlElement = document.createElement('ul');
            subUlElement.classList.add('nav-dropdown');

            menuItem.subItems.forEach(function (subItem) {
                var subLiElement = document.createElement('li');
                var subAElement = document.createElement('a');
                subAElement.href = subItem.link;
                subAElement.textContent = subItem.text;
                subLiElement.appendChild(subAElement);
                subUlElement.appendChild(subLiElement);
            });

            liElement.appendChild(subUlElement);
        }

        ulElement.appendChild(liElement);
    });

    navContainer.appendChild(ulElement);
}

function generateMobilMenu() {
    var navContainer = document.querySelector('#mNav .nav-container nav');
    var ulElement = document.createElement('ul');
    ulElement.classList.add('nav-list');


    menuItems.forEach(function (menuItem) {
        var liElement = document.createElement('li');
        var aElement = document.createElement('a');
        aElement.href = '#!';
        aElement.textContent = menuItem.label;
        liElement.appendChild(aElement);

        if (menuItem.subItems && menuItem.subItems.length > 0) {
            var subUlElement = document.createElement('ul');
            subUlElement.classList.add('nav-dropdown');

            menuItem.subItems.forEach(function (subItem) {
                var subLiElement = document.createElement('li');
                var subAElement = document.createElement('a');
                subAElement.href = subItem.link;
                subAElement.textContent = subItem.text;
                // Füge den onclick-Befehl hinzu, wenn es ein Submenu gibt
                if (subItem.subItems) {
                    subAElement.onclick = closeMobileNav;
                }
                subLiElement.appendChild(subAElement);
                subUlElement.appendChild(subLiElement);

            });

            liElement.appendChild(subUlElement);
        }

        ulElement.appendChild(liElement);
    });

    navContainer.appendChild(ulElement);
}


function setActiveMenu() {
    var currentPath = window.location.pathname;
    var menuLinks = document.querySelectorAll('#dNav .nav-list a');
    console.log(menuLinks)

    menuLinks.forEach(function (link) {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
}

function generateArrowNavigation(menuItems) {
    var arrowContainer = document.querySelector('.arrow-container');
    var arrowDiv = document.createElement('div');
    arrowDiv.classList.add('arrow-container');

    var flattenedSubItems = menuItems.reduce((acc, menuItem) => {
        if (menuItem.subItems && menuItem.subItems.length > 0) {
            acc.push(...menuItem.subItems);
        }
        return acc;
    }, []);

    var currentIndex = flattenedSubItems.findIndex(subItem => subItem.link === window.location.pathname);

    var prevIndex = (currentIndex - 1 + flattenedSubItems.length) % flattenedSubItems.length;
    var nextIndex = (currentIndex + 1) % flattenedSubItems.length;

    var prevLink = document.createElement('a');
    prevLink.href = flattenedSubItems[prevIndex].link;
    prevLink.innerHTML = '&larr;';
    prevLink.classList.add('arrow-item');
    arrowDiv.appendChild(prevLink);

    var nextLink = document.createElement('a');
    nextLink.href = flattenedSubItems[nextIndex].link;
    nextLink.innerHTML = '&rarr;';
    nextLink.classList.add('arrow-item');
    arrowDiv.appendChild(nextLink);

    arrowContainer.appendChild(arrowDiv);
}

// Verwende die Funktion mit deinem MenuItems-Objekt
generateArrowNavigation(menuItems);
