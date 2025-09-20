// Portfolio data with email templates
const portfolioData = {
    personalInfo: {
        name: "Harshvardhan Verma",
        phone: "+91-7415808345", 
        email: "erharshvardhanverma@gmail.com",
        github: "github.com/harshgambit",
        title: "Full Stack Developer & Chess Player",
        location: "Indore, MP, India"
    },
    systemInfo: {
        os: "Ubuntu 24.04 LTS (Noble Numbat)",
        kernel: "Linux 6.8.0-45-generic",
        desktop: "GNOME 46.0",
        memory: "16.0 GiB",
        processor: "Intel® Core™ i7-10750H CPU @ 2.60GHz × 12",
        graphics: "NVIDIA GeForce GTX 1650 Ti",
        hostname: "harshvardhan-laptop"
    },
    education: [
        {
            degree: "Bachelor of Technology - Computer Science and Engineering",
            institution: "Sri Aurobindo Institute of Technology - RGPV",
            location: "Indore, MP, India",
            duration: "Aug 2022 - June 2025",
            grade: "7.1 CGPA"
        },
        {
            degree: "Polytechnic Diploma - Computer Science",
            institution: "Shri Vaishnav Polytechnic College - RGPV", 
            location: "Indore, MP, India",
            duration: "Aug 2019 - June 2022",
            grade: "7.7 SGPA"
        }
    ],
    skills: {
        programmingLanguages: ["C", "C++", "JavaScript", "Python"],
        frameworks: ["React.js", "Node.js", "Express.js"],
        databases: ["MongoDB", "SQL"],
        tools: ["Git", "VSCode", "Github", "Numpy"],
        concepts: ["Data Structures", "Algorithms", "OOPs"],
        pursuing: ["QisKit (Quantum Computing)"]
    },
    experience: [
        {
            position: "Web Developer Intern",
            company: "Coddies", 
            location: "Indore, India",
            duration: "February 2024",
            achievements: [
                "Successfully resolved MongoDB data storage issues and fixed image upload functionality",
                "Developed and deployed attendance tracking system with coin generation features",
                "Implemented super admin dashboard with dynamic rendering capabilities",
                "Collaborated on frontend/backend development and deployed on Vercel/Netlify"
            ]
        }
    ],
    projects: [
        {
            name: "News Ride",
            description: "News web application providing access to various news categories with real-time updates",
            technologies: ["HTML", "Bootstrap", "React.js", "News API"],
            features: ["Responsive design", "Multiple news categories", "Real-time news fetching", "Clean navigation"],
            github: "https://github.com/harshgambit/news-ride",
            demo: "https://news-ride-demo.vercel.app"
        },
        {
            name: "Anonymous Blogger",
            description: "Blog platform enabling anonymous posting with admin moderation system", 
            technologies: ["HTML", "CSS", "JavaScript", "MongoDB", "Node.js", "Express.js", "EJS"],
            features: ["Anonymous posting", "Admin moderation", "Email-based filtering", "Freedom of speech focus"],
            github: "https://github.com/harshgambit/anonymous-blogger",
            demo: "https://anonymous-blogger-demo.herokuapp.com"
        },
        {
            name: "Dev Media",
            description: "UI project showcasing responsive design and mobile-friendly features",
            technologies: ["React", "Material-UI", "JavaScript", "HTML", "CSS"],
            features: ["Responsive design", "Mobile-friendly interface", "Modern UI components"],
            github: "https://github.com/harshgambit/dev-media",
            demo: "https://dev-media-demo.netlify.app"
        }
    ],
    emailTemplates: [
        {
            name: "Job Application",
            subject: "Application for [Position Name] - Harshvardhan Verma",
            template: "Dear Hiring Manager,\n\nI hope this email finds you well. I am writing to express my interest in the [Position Name] role at your organization.\n\nAs a Full Stack Developer with experience in React.js, Node.js, and MongoDB, I believe I would be a valuable addition to your team. My recent internship at Coddies has equipped me with practical experience in web development and deployment.\n\nI have attached my resume for your review. I would welcome the opportunity to discuss how my skills and enthusiasm can contribute to your team.\n\nThank you for your consideration.\n\nBest regards,\nHarshvardhan Verma\n+91-7415808345\nerharshvardhanverma@gmail.com"
        },
        {
            name: "Project Collaboration", 
            subject: "Collaboration Opportunity - Full Stack Developer",
            template: "Hi there,\n\nI came across your project and I'm very interested in contributing. As a Full Stack Developer with experience in React.js, Node.js, and MongoDB, I believe I can add value to your team.\n\nI have worked on projects like News Ride (React news application) and Anonymous Blogger (MERN stack), and I'm always eager to take on new challenges.\n\nWould you be interested in discussing potential collaboration?\n\nLooking forward to hearing from you.\n\nBest regards,\nHarshvardhan Verma\ngithub.com/harshgambit"
        },
        {
            name: "Professional Inquiry",
            subject: "Professional Inquiry - Harshvardhan Verma",
            template: "Dear [Name],\n\nI hope you're doing well. I'm reaching out to introduce myself and explore potential opportunities for professional collaboration.\n\nI'm Harshvardhan Verma, a Full Stack Developer currently pursuing my B.Tech in Computer Science from Sri Aurobindo Institute of Technology. I have hands-on experience with modern web technologies and have completed an internship at Coddies.\n\nI would love to connect and learn more about your work. Please let me know if you'd be interested in having a conversation.\n\nThank you for your time.\n\nWarm regards,\nHarshvardhan Verma"
        }
    ],
    fileSystem: {
        "/home/harshvardhan": {
            "README.md": "file",
            "Resume.pdf": "file",
            "Desktop": "folder",
            "Documents": "folder", 
            "Downloads": "folder",
            "Projects": "folder",
            "Pictures": "folder",
            "Music": "folder",
            "Videos": "folder"
        },
        "/home/harshvardhan/Desktop": {
            "README.md": "file",
            "Projects": "folder",
            "Resume.pdf": "file"
        },
        "/home/harshvardhan/Documents": {
            "Resume.pdf": "file",
            "Certificates": "folder",
            "Projects": "folder"
        },
        "/home/harshvardhan/Downloads": {
            "project-demos": "folder",
            "code-samples": "folder"
        },
        "/home/harshvardhan/Projects": {
            "News-Ride": "folder",
            "Anonymous-Blogger": "folder", 
            "Dev-Media": "folder"
        }
    }
};

// Global state
let currentDirectory = "/home/harshvardhan";
let activeWindows = new Set();
let windowZIndex = 1000;
let draggedWindow = null;
let dragOffset = { x: 0, y: 0 };
let isMobile = false;
let isTablet = false;
let isDesktop = false;

// Initialize the desktop environment
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing Ubuntu Desktop Environment...');
    detectDeviceType();
    showBootScreen();
});

// Device detection
function detectDeviceType() {
    const width = window.innerWidth;
    isMobile = width <= 767;
    isTablet = width >= 768 && width <= 1199;
    isDesktop = width >= 1200;
    
    console.log(`Device type: ${isMobile ? 'Mobile' : isTablet ? 'Tablet' : 'Desktop'} (${width}px)`);
    
    // Update UI elements based on device type
    if (isMobile) {
        document.body.classList.add('mobile-device');
    } else {
        document.body.classList.remove('mobile-device');
    }
}

// Boot screen animation
function showBootScreen() {
    const bootScreen = document.getElementById('boot-screen');
    const desktop = document.getElementById('desktop');
    
    // Hide desktop initially
    desktop.classList.add('hidden');
    
    // Show boot screen for 3 seconds
    setTimeout(() => {
        bootScreen.classList.add('fade-out');
        setTimeout(() => {
            bootScreen.style.display = 'none';
            desktop.classList.remove('hidden');
            initializeDesktop();
        }, 500);
    }, 3000);
}

// Initialize desktop functionality
function initializeDesktop() {
    console.log('Desktop loaded successfully');
    
    // Initialize components
    initializeWindowManagement();
    initializeDesktopInteractions();
    initializeTaskbar();
    initializeApplicationsMenu();
    initializeMobileNavigation();
    initializeTerminal();
    initializeFileManager();
    initializeMailClient();
    initializeSettings();
    initializeJarvis();
    
    // Update time
    updateCurrentTime();
    setInterval(updateCurrentTime, 1000);
    
    // Handle window resize
    window.addEventListener('resize', handleResize);
    
    // Show welcome notification after a delay
    setTimeout(() => {
        const message = isMobile ? 
            "Welcome to Harshvardhan's mobile portfolio! Tap the menu button to explore applications." :
            "Welcome to Harshvardhan's Ubuntu desktop! I'm here to help you explore his portfolio. Try typing 'help' in the terminal or ask me anything about his work.";
        showJarvisNotification(message);
    }, 2000);
}

// Handle window resize
function handleResize() {
    const prevMobile = isMobile;
    const prevTablet = isTablet;
    
    detectDeviceType();
    
    // If device type changed, update UI accordingly
    if (prevMobile !== isMobile || prevTablet !== isTablet) {
        // Close all windows on device type change
        document.querySelectorAll('.window:not(.hidden)').forEach(window => {
            closeWindow(window);
        });
        
        // Update navigation
        const mobileNav = document.getElementById('mobile-nav');
        const applicationsMenu = document.getElementById('applications-menu');
        
        if (isMobile && mobileNav) {
            applicationsMenu && applicationsMenu.classList.add('hidden');
        } else if (applicationsMenu) {
            mobileNav && mobileNav.classList.add('hidden');
        }
    }
}

// Mobile Navigation
function initializeMobileNavigation() {
    console.log('Initializing mobile navigation...');
    
    const mobileNavClose = document.getElementById('mobile-nav-close');
    const mobileNav = document.getElementById('mobile-nav');
    
    // Mobile apps
    document.querySelectorAll('.mobile-app').forEach(app => {
        app.addEventListener('click', function(e) {
            e.stopPropagation();
            const appName = this.dataset.app;
            console.log(`Mobile app clicked: ${appName}`);
            
            openWindow(appName);
            if (mobileNav) mobileNav.classList.add('hidden');
        });
    });
    
    // Close mobile nav
    if (mobileNavClose) {
        mobileNavClose.addEventListener('click', function() {
            if (mobileNav) mobileNav.classList.add('hidden');
        });
    }
    
    // Close on background tap
    if (mobileNav) {
        mobileNav.addEventListener('click', function(e) {
            if (e.target === mobileNav) {
                mobileNav.classList.add('hidden');
            }
        });
    }
}

// Window Management
function initializeWindowManagement() {
    console.log('Initializing window management...');
    
    // Window controls
    document.addEventListener('click', function(e) {
        const control = e.target.closest('.window-control');
        if (control) {
            const window = control.closest('.window');
            
            if (control.classList.contains('close')) {
                closeWindow(window);
            } else if (control.classList.contains('minimize')) {
                minimizeWindow(window);
            } else if (control.classList.contains('maximize')) {
                toggleMaximizeWindow(window);
            }
            
            e.stopPropagation();
        }
    });
    
    // Window dragging (desktop only)
    if (isDesktop) {
        document.addEventListener('mousedown', function(e) {
            const titlebar = e.target.closest('.window-titlebar');
            if (titlebar && !e.target.closest('.window-control')) {
                const window = titlebar.closest('.window');
                startDragging(window, e);
                e.preventDefault();
            }
        });
        
        document.addEventListener('mousemove', handleWindowDrag);
        document.addEventListener('mouseup', stopDragging);
    }
    
    // Window focusing
    document.addEventListener('mousedown', function(e) {
        const window = e.target.closest('.window');
        if (window) {
            focusWindow(window);
        }
    });
}

function openWindow(appName) {
    console.log(`Attempting to open ${appName} window...`);
    
    const window = document.getElementById(`${appName}-window`);
    if (!window) {
        console.error(`Window element not found: ${appName}-window`);
        return;
    }
    
    // If window is already open, just focus it
    if (activeWindows.has(appName) && !window.classList.contains('hidden')) {
        focusWindow(window);
        if (window.classList.contains('minimized')) {
            window.classList.remove('minimized');
        }
        return;
    }
    
    // Position and size window based on device type
    if (isMobile) {
        // Mobile: full screen
        window.style.position = 'fixed';
        window.style.left = '0px';
        window.style.top = '0px';
        window.style.width = '100vw';
        window.style.height = 'calc(100vh - 60px)';
        window.style.zIndex = (++windowZIndex).toString();
    } else {
        // Desktop/Tablet: windowed
        const offset = activeWindows.size * 30;
        window.style.position = 'absolute';
        window.style.left = `${100 + offset}px`;
        window.style.top = `${100 + offset}px`;
        window.style.width = isTablet ? 'min(90vw, 800px)' : '600px';
        window.style.height = isTablet ? 'min(80vh, 600px)' : '450px';
        window.style.zIndex = (++windowZIndex).toString();
    }
    
    // Show window
    window.classList.remove('hidden', 'minimized');
    window.style.display = 'flex';
    activeWindows.add(appName);
    
    // Focus window
    focusWindow(window);
    
    // Update taskbar
    updateTaskbarApp(appName, true);
    
    // Initialize app-specific content
    setTimeout(() => {
        if (appName === 'file-manager') {
            loadFileManagerContent();
        } else if (appName === 'terminal') {
            const terminalInput = document.getElementById('terminal-command');
            if (terminalInput && !isMobile) terminalInput.focus();
        } else if (appName === 'mail') {
            initializeEmailCompose();
        }
    }, 100);
    
    console.log(`Successfully opened ${appName} window`);
}

function closeWindow(window) {
    const appName = window.dataset.app;
    console.log(`Closing ${appName} window`);
    
    window.classList.add('hidden');
    window.style.display = 'none';
    activeWindows.delete(appName);
    updateTaskbarApp(appName, false);
}

function minimizeWindow(window) {
    console.log(`Minimizing ${window.dataset.app} window`);
    if (isMobile) {
        // On mobile, minimizing closes the window
        closeWindow(window);
    } else {
        window.classList.add('minimized');
    }
}

function toggleMaximizeWindow(window) {
    if (isMobile) return; // No maximize on mobile
    
    console.log(`Toggling maximize for ${window.dataset.app} window`);
    window.classList.toggle('maximized');
}

function focusWindow(window) {
    // Remove active class from all windows
    document.querySelectorAll('.window').forEach(w => w.classList.remove('active'));
    
    // Add active class and bring to front
    window.classList.add('active');
    window.style.zIndex = (++windowZIndex).toString();
}

function startDragging(window, e) {
    if (window.classList.contains('maximized') || isMobile) return;
    
    draggedWindow = window;
    const rect = window.getBoundingClientRect();
    dragOffset.x = e.clientX - rect.left;
    dragOffset.y = e.clientY - rect.top;
    
    focusWindow(window);
    document.body.style.cursor = 'move';
    document.body.style.userSelect = 'none';
}

function handleWindowDrag(e) {
    if (!draggedWindow) return;
    
    const x = e.clientX - dragOffset.x;
    const y = e.clientY - dragOffset.y;
    
    // Keep window within screen bounds
    const maxX = window.innerWidth - draggedWindow.offsetWidth;
    const maxY = window.innerHeight - draggedWindow.offsetHeight - 48;
    
    draggedWindow.style.left = `${Math.max(0, Math.min(x, maxX))}px`;
    draggedWindow.style.top = `${Math.max(0, Math.min(y, maxY))}px`;
}

function stopDragging() {
    draggedWindow = null;
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
}

// Desktop Interactions
function initializeDesktopInteractions() {
    console.log('Initializing desktop interactions...');
    
    // Desktop icons double-click/tap
    document.querySelectorAll('.desktop-icon').forEach(icon => {
        if (isMobile) {
            // Single tap on mobile
            icon.addEventListener('click', function(e) {
                e.preventDefault();
                const appName = this.dataset.app;
                console.log(`Desktop icon tapped: ${appName}`);
                openWindow(appName);
            });
        } else {
            // Double click on desktop
            icon.addEventListener('dblclick', function(e) {
                e.preventDefault();
                const appName = this.dataset.app;
                console.log(`Desktop icon double-clicked: ${appName}`);
                openWindow(appName);
            });
        }
    });
    
    // Right-click context menu (desktop only)
    if (!isMobile) {
        const desktop = document.querySelector('.desktop');
        const contextMenu = document.getElementById('context-menu');
        
        if (desktop && contextMenu) {
            desktop.addEventListener('contextmenu', function(e) {
                e.preventDefault();
                showContextMenu(e.clientX, e.clientY);
            });
            
            // Close context menu on click outside
            document.addEventListener('click', function(e) {
                if (!contextMenu.contains(e.target)) {
                    contextMenu.classList.add('hidden');
                }
            });
            
            // Context menu actions
            document.querySelectorAll('.context-item').forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    const action = this.dataset.action;
                    console.log(`Context menu action: ${action}`);
                    handleContextAction(action);
                });
            });
        }
    }
}

function showContextMenu(x, y) {
    const contextMenu = document.getElementById('context-menu');
    if (!contextMenu) return;
    
    // Ensure menu stays within viewport
    const menuWidth = 160;
    const menuHeight = 120;
    
    if (x + menuWidth > window.innerWidth) {
        x = window.innerWidth - menuWidth;
    }
    if (y + menuHeight > window.innerHeight) {
        y = window.innerHeight - menuHeight;
    }
    
    contextMenu.style.left = `${x}px`;
    contextMenu.style.top = `${y}px`;
    contextMenu.classList.remove('hidden');
}

function handleContextAction(action) {
    console.log(`Handling context action: ${action}`);
    
    switch(action) {
        case 'open-terminal':
            openWindow('terminal');
            break;
        case 'compose-email':
            openWindow('mail');
            break;
        case 'refresh':
            console.log('Desktop refreshed');
            showJarvisNotification('Desktop refreshed!');
            break;
        case 'properties':
            openWindow('settings');
            break;
    }
    
    // Hide context menu
    const contextMenu = document.getElementById('context-menu');
    if (contextMenu) {
        contextMenu.classList.add('hidden');
    }
}

// Taskbar
function initializeTaskbar() {
    console.log('Initializing taskbar...');
    
    // App menu toggle
    const appMenu = document.getElementById('app-menu');
    const applicationsMenu = document.getElementById('applications-menu');
    const mobileNav = document.getElementById('mobile-nav');
    
    if (appMenu) {
        appMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            console.log('App menu clicked');
            
            if (isMobile && mobileNav) {
                mobileNav.classList.toggle('hidden');
                if (applicationsMenu) applicationsMenu.classList.add('hidden');
            } else if (!isMobile && applicationsMenu) {
                applicationsMenu.classList.toggle('hidden');
                if (mobileNav) mobileNav.classList.add('hidden');
            }
        });
    }
    
    // Taskbar app clicks
    document.querySelectorAll('.taskbar-app').forEach(app => {
        app.addEventListener('click', function(e) {
            e.stopPropagation();
            const appName = this.dataset.app;
            console.log(`Taskbar app clicked: ${appName}`);
            
            const window = document.getElementById(`${appName}-window`);
            
            if (activeWindows.has(appName) && window && !window.classList.contains('hidden')) {
                if (window.classList.contains('minimized')) {
                    window.classList.remove('minimized');
                    focusWindow(window);
                } else if (window.classList.contains('active')) {
                    minimizeWindow(window);
                } else {
                    focusWindow(window);
                }
            } else {
                openWindow(appName);
            }
        });
    });
}

function updateTaskbarApp(appName, isActive) {
    const taskbarApp = document.querySelector(`.taskbar-app[data-app="${appName}"]`);
    if (taskbarApp) {
        taskbarApp.classList.toggle('active', isActive);
    }
}

function updateCurrentTime() {
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        const now = new Date();
        const timeString = now.toLocaleTimeString('en-US', { 
            hour12: false, 
            hour: '2-digit', 
            minute: '2-digit' 
        });
        const dateString = now.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        });
        timeElement.textContent = isMobile ? timeString : `${timeString} ${dateString}`;
    }
}

// Applications Menu
function initializeApplicationsMenu() {
    if (isMobile) return; // Skip for mobile
    
    console.log('Initializing applications menu...');
    
    const appSearch = document.getElementById('app-search');
    const appCategories = document.querySelectorAll('.app-category');
    const menuApps = document.querySelectorAll('.menu-app');
    const applicationsMenu = document.getElementById('applications-menu');
    const appMenu = document.getElementById('app-menu');
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (applicationsMenu && !applicationsMenu.contains(e.target) && appMenu && !appMenu.contains(e.target)) {
            applicationsMenu.classList.add('hidden');
        }
    });
    
    // App launches from menu
    menuApps.forEach(app => {
        app.addEventListener('click', function(e) {
            e.stopPropagation();
            const appName = this.dataset.app;
            console.log(`Menu app clicked: ${appName}`);
            
            openWindow(appName);
            if (applicationsMenu) applicationsMenu.classList.add('hidden');
        });
    });
    
    // Category filtering
    appCategories.forEach(category => {
        category.addEventListener('click', function() {
            // Update active category
            appCategories.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            // Filter apps
            const selectedCategory = this.dataset.category;
            filterApps(selectedCategory);
        });
    });
    
    // Search functionality
    if (appSearch) {
        appSearch.addEventListener('input', function() {
            const query = this.value.toLowerCase();
            searchApps(query);
        });
    }
}

function filterApps(category) {
    const menuApps = document.querySelectorAll('.menu-app');
    
    menuApps.forEach(app => {
        const appCategory = app.dataset.category;
        if (category === 'all' || appCategory === category) {
            app.style.display = 'flex';
        } else {
            app.style.display = 'none';
        }
    });
}

function searchApps(query) {
    const menuApps = document.querySelectorAll('.menu-app');
    
    menuApps.forEach(app => {
        const appName = app.querySelector('.menu-app-name').textContent.toLowerCase();
        if (appName.includes(query)) {
            app.style.display = 'flex';
        } else {
            app.style.display = 'none';
        }
    });
}

// Terminal
function initializeTerminal() {
    console.log('Initializing terminal...');
    
    const terminalInput = document.getElementById('terminal-command');
    
    if (terminalInput) {
        terminalInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                const command = this.value.trim();
                if (command) {
                    executeCommand(command);
                    this.value = '';
                }
                e.preventDefault();
            }
        });
        
        // Mobile optimization
        if (isMobile) {
            terminalInput.setAttribute('autocapitalize', 'none');
            terminalInput.setAttribute('autocorrect', 'off');
        }
    }
    
    // Focus terminal input when window is clicked
    const terminalWindow = document.getElementById('terminal-window');
    if (terminalWindow) {
        terminalWindow.addEventListener('click', function() {
            if (terminalInput && !isMobile) {
                setTimeout(() => terminalInput.focus(), 100);
            }
        });
    }
}

function executeCommand(command) {
    const output = document.getElementById('terminal-output');
    if (!output) return;
    
    // Add command to output
    const commandLine = document.createElement('div');
    commandLine.className = 'terminal-line';
    commandLine.innerHTML = `<span class="prompt-user">harshvardhan@harshvardhan-laptop</span>:<span class="prompt-path">${currentDirectory.replace('/home/harshvardhan', '~')}</span>$ ${command}`;
    output.appendChild(commandLine);
    
    // Process command
    const result = processCommand(command);
    
    // Add result to output
    if (result) {
        const resultLine = document.createElement('div');
        resultLine.className = 'terminal-line';
        resultLine.innerHTML = result;
        output.appendChild(resultLine);
    }
    
    // Add new prompt
    const promptLine = document.createElement('div');
    promptLine.className = 'terminal-prompt';
    promptLine.innerHTML = `<span class="prompt-user">harshvardhan@harshvardhan-laptop</span>:<span class="prompt-path">${currentDirectory.replace('/home/harshvardhan', '~')}</span>$ `;
    output.appendChild(promptLine);
    
    // Scroll to bottom
    output.scrollTop = output.scrollHeight;
}

function processCommand(command) {
    const args = command.split(' ');
    const cmd = args[0].toLowerCase();
    
    switch(cmd) {
        case 'help':
            return `Available commands:
ls          - List directory contents
cat         - Display file contents  
cd          - Change directory
pwd         - Print working directory
whoami      - Display current user
uname       - System information
clear       - Clear terminal
about       - About Harshvardhan
skills      - Technical skills
projects    - View projects
contact     - Contact information
email       - Open email client
resume      - Display resume
education   - Educational background
experience  - Work experience
jarvis      - Activate JARVIS assistant`;
            
        case 'ls':
            return listDirectory(currentDirectory);
            
        case 'pwd':
            return currentDirectory;
            
        case 'whoami':
            return 'harshvardhan';
            
        case 'uname':
            return `${portfolioData.systemInfo.os} ${portfolioData.systemInfo.kernel}`;
            
        case 'clear':
            document.getElementById('terminal-output').innerHTML = '';
            return '';
            
        case 'about':
            return `Name: ${portfolioData.personalInfo.name}
Title: ${portfolioData.personalInfo.title}
Location: ${portfolioData.personalInfo.location}
Email: ${portfolioData.personalInfo.email}
Phone: ${portfolioData.personalInfo.phone}
GitHub: ${portfolioData.personalInfo.github}

About: Full Stack Developer currently pursuing Bachelor's in Computer Science at RGPV. 
Passionate about creating modern web applications and strategic chess playing.`;

        case 'skills':
            return `Technical Skills:
Programming Languages: ${portfolioData.skills.programmingLanguages.join(', ')}
Frameworks: ${portfolioData.skills.frameworks.join(', ')}
Databases: ${portfolioData.skills.databases.join(', ')}
Tools: ${portfolioData.skills.tools.join(', ')}
Concepts: ${portfolioData.skills.concepts.join(', ')}
Currently Learning: ${portfolioData.skills.pursuing.join(', ')}`;

        case 'projects':
            let projectsOutput = 'Featured Projects:\n\n';
            portfolioData.projects.forEach((project, index) => {
                projectsOutput += `${index + 1}. ${project.name}
   Description: ${project.description}
   Technologies: ${project.technologies.join(', ')}
   Features: ${project.features.join(', ')}
   GitHub: ${project.github}
   Demo: ${project.demo}

`;
            });
            return projectsOutput;

        case 'contact':
            return `Contact Information:
Email: ${portfolioData.personalInfo.email}
Phone: ${portfolioData.personalInfo.phone}
GitHub: ${portfolioData.personalInfo.github}
Location: ${portfolioData.personalInfo.location}

Use 'email' command to compose a message.`;

        case 'education':
            let eduOutput = 'Education:\n\n';
            portfolioData.education.forEach((edu, index) => {
                eduOutput += `${index + 1}. ${edu.degree}
   Institution: ${edu.institution}
   Location: ${edu.location}
   Duration: ${edu.duration}
   Grade: ${edu.grade}

`;
            });
            return eduOutput;

        case 'experience':
            const exp = portfolioData.experience[0];
            return `Work Experience:

${exp.position} - ${exp.company}
Location: ${exp.location}
Duration: ${exp.duration}

Achievements:
${exp.achievements.map(achievement => `• ${achievement}`).join('\n')}`;

        case 'resume':
            return `${portfolioData.personalInfo.name} - ${portfolioData.personalInfo.title}
${portfolioData.personalInfo.email} | ${portfolioData.personalInfo.phone} | ${portfolioData.personalInfo.github}

Use 'education', 'experience', 'skills', 'projects' commands for detailed information.`;

        case 'email':
            openWindow('mail');
            return 'Opening email client...';

        case 'cd':
            if (args.length < 2) return currentDirectory;
            return changeDirectory(args[1]);

        case 'cat':
            if (args.length < 2) return 'cat: missing file operand';
            return readFile(args[1]);

        case 'jarvis':
            showJarvisNotification("JARVIS activated! Hello, I'm your portfolio assistant. How can I help you explore Harshvardhan's work?");
            return 'JARVIS system assistant activated. Check the notification for interaction.';

        default:
            return `bash: ${command}: command not found`;
    }
}

function listDirectory(path) {
    const contents = portfolioData.fileSystem[path];
    if (!contents) return 'ls: cannot access directory';
    
    let output = '';
    Object.entries(contents).forEach(([name, type]) => {
        const prefix = type === 'folder' ? 'drwxr-xr-x' : '-rw-r--r--';
        const color = type === 'folder' ? 'color: #3465A4; font-weight: bold;' : '';
        output += `<span style="${color}">${prefix}  harshvardhan harshvardhan  4096 Sep 20 04:00 ${name}</span>\n`;
    });
    return output;
}

function changeDirectory(path) {
    if (path === '..') {
        const parts = currentDirectory.split('/');
        if (parts.length > 3) { // Don't go above /home/harshvardhan
            parts.pop();
            currentDirectory = parts.join('/');
        }
        return '';
    } else if (path === '~' || path === '/home/harshvardhan') {
        currentDirectory = '/home/harshvardhan';
        return '';
    } else if (path.startsWith('/')) {
        if (portfolioData.fileSystem[path]) {
            currentDirectory = path;
            return '';
        }
    } else {
        const newPath = `${currentDirectory}/${path}`;
        if (portfolioData.fileSystem[newPath]) {
            currentDirectory = newPath;
            return '';
        }
    }
    return `bash: cd: ${path}: No such file or directory`;
}

function readFile(filename) {
    const currentContents = portfolioData.fileSystem[currentDirectory];
    if (!currentContents || !currentContents[filename] || currentContents[filename] === 'folder') {
        return `cat: ${filename}: No such file or directory`;
    }
    
    if (filename === 'README.md') {
        const editorContent = document.getElementById('editor-content');
        return editorContent ? editorContent.textContent : 'README.md content not available';
    } else if (filename === 'Resume.pdf') {
        return `Resume Summary for ${portfolioData.personalInfo.name}

${portfolioData.personalInfo.title}
${portfolioData.personalInfo.location}

Contact: ${portfolioData.personalInfo.email} | ${portfolioData.personalInfo.phone}
GitHub: ${portfolioData.personalInfo.github}

Use 'education', 'experience', 'skills', 'projects' for detailed information.`;
    }
    
    return `This is a ${filename} file in ${currentDirectory}`;
}

// File Manager
function initializeFileManager() {
    console.log('Initializing file manager...');
    
    // Sidebar navigation
    document.querySelectorAll('.file-manager-sidebar .sidebar-item').forEach(item => {
        item.addEventListener('click', function() {
            // Update active item
            document.querySelectorAll('.file-manager-sidebar .sidebar-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            // Load directory
            const path = this.dataset.path;
            loadFileManagerDirectory(path);
        });
    });
}

function loadFileManagerContent() {
    loadFileManagerDirectory('/home/harshvardhan');
}

function loadFileManagerDirectory(path) {
    const fileView = document.getElementById('file-view');
    const pathElement = document.querySelector('.toolbar-path .path-segment');
    
    if (!fileView || !pathElement) return;
    
    // Update path
    pathElement.textContent = path.split('/').pop() || 'Home';
    pathElement.dataset.path = path;
    
    // Clear current files
    fileView.innerHTML = '';
    
    // Load directory contents
    const contents = portfolioData.fileSystem[path];
    if (!contents) return;
    
    Object.entries(contents).forEach(([name, type]) => {
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.innerHTML = `
            <div class="file-icon ${type === 'folder' ? 'folder' : 'file'}-icon"></div>
            <div class="file-name">${name}</div>
        `;
        
        // Add click/touch handler
        const eventType = isMobile ? 'click' : 'dblclick';
        fileItem.addEventListener(eventType, function(e) {
            e.preventDefault();
            if (type === 'folder') {
                const newPath = `${path}/${name}`;
                loadFileManagerDirectory(newPath);
                
                // Update sidebar active item
                const sidebarItem = document.querySelector(`.file-manager-sidebar .sidebar-item[data-path="${newPath}"]`);
                if (sidebarItem) {
                    document.querySelectorAll('.file-manager-sidebar .sidebar-item').forEach(i => i.classList.remove('active'));
                    sidebarItem.classList.add('active');
                }
            } else if (name === 'README.md') {
                openWindow('text-editor');
            }
        });
        
        fileView.appendChild(fileItem);
    });
}

// Mail Client
function initializeMailClient() {
    console.log('Initializing mail client...');
    
    // Template selection
    document.querySelectorAll('.template-item').forEach(item => {
        item.addEventListener('click', function() {
            const templateType = this.dataset.template;
            loadEmailTemplate(templateType);
        });
    });
    
    // Email actions
    const sendBtn = document.getElementById('send-email');
    const clearBtn = document.getElementById('clear-email');
    const composeNewBtn = document.getElementById('compose-new');
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendEmail);
    }
    
    if (clearBtn) {
        clearBtn.addEventListener('click', clearEmailForm);
    }
    
    if (composeNewBtn) {
        composeNewBtn.addEventListener('click', function() {
            showComposeForm();
            clearEmailForm();
        });
    }
}

function initializeEmailCompose() {
    // Pre-fill the "To" field with Harshvardhan's email
    const mailTo = document.getElementById('mail-to');
    if (mailTo) {
        mailTo.value = portfolioData.personalInfo.email;
    }
    
    showComposeForm();
}

function loadEmailTemplate(templateType) {
    const template = portfolioData.emailTemplates.find(t => t.name.toLowerCase().includes(templateType));
    if (!template) return;
    
    const subjectField = document.getElementById('mail-subject');
    const messageField = document.getElementById('mail-message');
    
    if (subjectField) {
        subjectField.value = template.subject;
    }
    
    if (messageField) {
        messageField.value = template.template;
    }
    
    showJarvisNotification(`Email template "${template.name}" loaded successfully!`);
}

function sendEmail() {
    const to = document.getElementById('mail-to').value;
    const subject = document.getElementById('mail-subject').value;
    const message = document.getElementById('mail-message').value;
    
    if (!subject.trim() || !message.trim()) {
        showJarvisNotification('Please fill in both subject and message fields.');
        return;
    }
    
    // Simulate sending email
    console.log('Sending email:', { to, subject, message });
    
    // Show success message
    showEmailSuccess(to);
    
    // Show notification
    showJarvisNotification(`Email sent successfully to ${to}!`);
}

function showEmailSuccess(email) {
    const composeForm = document.getElementById('compose-form');
    const successView = document.getElementById('email-success');
    const sentToElement = document.getElementById('sent-to-email');
    
    if (composeForm && successView) {
        composeForm.classList.add('hidden');
        successView.classList.remove('hidden');
        
        if (sentToElement) {
            sentToElement.textContent = email;
        }
    }
}

function showComposeForm() {
    const composeForm = document.getElementById('compose-form');
    const successView = document.getElementById('email-success');
    
    if (composeForm && successView) {
        composeForm.classList.remove('hidden');
        successView.classList.add('hidden');
    }
}

function clearEmailForm() {
    const subjectField = document.getElementById('mail-subject');
    const messageField = document.getElementById('mail-message');
    
    if (subjectField) subjectField.value = '';
    if (messageField) messageField.value = '';
}

// Settings
function initializeSettings() {
    console.log('Initializing settings...');
    
    // Settings navigation
    document.querySelectorAll('.settings-category').forEach(category => {
        category.addEventListener('click', function() {
            // Update active category
            document.querySelectorAll('.settings-category').forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding panel
            const categoryName = this.dataset.category;
            showSettingsPanel(categoryName);
        });
    });
    
    // Write Email button
    const writeEmailBtn = document.getElementById('write-email-btn');
    if (writeEmailBtn) {
        writeEmailBtn.addEventListener('click', function() {
            console.log('Write Email button clicked');
            openWindow('mail');
        });
    }
}

function showSettingsPanel(panelName) {
    // Hide all panels
    document.querySelectorAll('.settings-panel').forEach(panel => panel.classList.remove('active'));
    
    // Show selected panel
    const targetPanel = document.querySelector(`.settings-panel[data-panel="${panelName}"]`);
    if (targetPanel) {
        targetPanel.classList.add('active');
    }
}

// JARVIS Assistant
function initializeJarvis() {
    console.log('Initializing JARVIS...');
    
    const jarvisWidget = document.getElementById('jarvis-widget');
    const jarvisNotification = document.getElementById('jarvis-notification');
    const notificationClose = document.querySelector('.notification-close');
    
    // Widget click
    if (jarvisWidget) {
        jarvisWidget.addEventListener('click', function() {
            const message = isMobile ?
                "Hello! I'm JARVIS, Harshvardhan's digital assistant. Tap apps in the menu to explore his portfolio or use the contact section to send him an email!" :
                "Hello! I'm JARVIS, Harshvardhan's digital assistant. I can help you explore his portfolio through the terminal or applications. What would you like to know?";
            showJarvisNotification(message);
        });
    }
    
    // Close notification
    if (notificationClose) {
        notificationClose.addEventListener('click', function() {
            if (jarvisNotification) {
                jarvisNotification.classList.add('hidden');
            }
        });
    }
}

function showJarvisNotification(message) {
    const notification = document.getElementById('jarvis-notification');
    const messageElement = document.getElementById('notification-message');
    
    if (notification && messageElement) {
        messageElement.textContent = message;
        notification.classList.remove('hidden');
        
        // Auto-hide after 8 seconds
        setTimeout(() => {
            notification.classList.add('hidden');
        }, 8000);
    }
}

// Keyboard shortcuts (desktop only)
document.addEventListener('keydown', function(e) {
    if (isMobile) return;
    
    // Ctrl+Alt+T for terminal
    if (e.ctrlKey && e.altKey && e.key === 't') {
        e.preventDefault();
        openWindow('terminal');
    }
    
    // Ctrl+Alt+F for file manager
    if (e.ctrlKey && e.altKey && e.key === 'f') {
        e.preventDefault();
        openWindow('file-manager');
    }
    
    // Ctrl+Alt+M for mail
    if (e.ctrlKey && e.altKey && e.key === 'm') {
        e.preventDefault();
        openWindow('mail');
    }
});

// Handle window resizing with throttling
let resizeTimeout;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        handleResize();
        
        // Ensure windows stay within bounds for desktop
        if (!isMobile) {
            document.querySelectorAll('.window:not(.hidden):not(.maximized)').forEach(window => {
                const rect = window.getBoundingClientRect();
                const maxX = window.innerWidth - rect.width;
                const maxY = window.innerHeight - rect.height - 48;
                
                if (rect.left > maxX) window.style.left = `${Math.max(0, maxX)}px`;
                if (rect.top > maxY) window.style.top = `${Math.max(0, maxY)}px`;
                if (rect.left < 0) window.style.left = '0px';
                if (rect.top < 0) window.style.top = '0px';
            });
        }
    }, 100);
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'KeyB', 'KeyA'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.code);
    
    if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
    }
    
    if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
        showJarvisNotification("♟️ Chess master mode activated! Harshvardhan appreciates fellow chess enthusiasts. Strategic thinking at its finest!");
        konamiCode = [];
    }
});

console.log(`Ubuntu Desktop Environment initialized successfully! Device: ${isMobile ? 'Mobile' : isTablet ? 'Tablet' : 'Desktop'}`);