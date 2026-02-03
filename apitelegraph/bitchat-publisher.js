const axios = require('axios');
const fs = require('fs');
const path = require('path');

class TelegraphClient {
    constructor() {
        this.baseURL = 'https://api.telegra.ph';
        this.accessToken = null;
    }

    async createAccount(shortName, authorName = '', authorUrl = '') {
        try {
            const response = await axios.get(`${this.baseURL}/createAccount`, {
                params: {
                    short_name: shortName,
                    author_name: authorName,
                    author_url: authorUrl
                }
            });

            if (response.data.ok) {
                this.accessToken = response.data.result.access_token;
                console.log('✅ Account created successfully!');
                console.log(`📝 Account: ${response.data.result.short_name}`);
                return response.data.result;
            } else {
                throw new Error(response.data.error);
            }
        } catch (error) {
            console.error('❌ Error creating account:', error.message);
            throw error;
        }
    }

    async createPage(title, content, authorName = '', authorUrl = '', returnContent = true) {
        if (!this.accessToken) {
            throw new Error('No access token. Please create an account first.');
        }

        try {
            const response = await axios.post(`${this.baseURL}/createPage`, {
                access_token: this.accessToken,
                title: title,
                content: content,
                author_name: authorName,
                author_url: authorUrl,
                return_content: returnContent
            });

            if (response.data.ok) {
                console.log('✅ Page created successfully!');
                console.log(`📄 Title: ${response.data.result.title}`);
                console.log(`🔗 URL: ${response.data.result.url}`);
                console.log(`📊 Views: ${response.data.result.views}`);
                return response.data.result;
            } else {
                throw new Error(response.data.error);
            }
        } catch (error) {
            console.error('❌ Error creating page:', error.message);
            throw error;
        }
    }
}

function parseContentFromFile(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split('\n').filter(line => line.trim() !== '');
        
        // Extract title (first line after "Titulo:")
        const titleLine = lines[0];
        const title = titleLine.replace('Titulo: ', '').trim();
        
        // Find download links
        const iosLink = lines.find(line => line.includes('iOS'))?.split(': ')[1] || '';
        const androidLink = lines.find(line => line.includes('Android'))?.split(': ')[1] || '';
        
        // Find author info and YouTube channel
        const authorLine = lines.find(line => line.includes('Autor:')) || '';
        const authorInfo = authorLine.replace('Autor: ', '').split(' --> ');
        const authorName = authorInfo[0] || 'Bachecubano';
        const youtubeUrl = authorInfo[1] || '';
        
        // Get the main content (everything after the metadata)
        const contentStartIndex = lines.findIndex(line => line.startsWith('Muy buenas'));
        const mainContent = lines.slice(contentStartIndex).join(' ');
        
        return {
            title,
            authorName,
            authorUrl: youtubeUrl, // Use YouTube URL as author URL
            youtubeUrl,
            iosLink,
            androidLink,
            mainContent
        };
    } catch (error) {
        console.error('Error reading file:', error.message);
        throw error;
    }
}

function createTelegraphContent(parsedData) {
    const { title, iosLink, androidLink, mainContent, authorName, youtubeUrl } = parsedData;
    
    // Split content into paragraphs (roughly every 500 characters)
    const paragraphs = [];
    const words = mainContent.split(' ');
    let currentParagraph = '';
    
    for (const word of words) {
        if (currentParagraph.length + word.length > 500 && currentParagraph.length > 0) {
            paragraphs.push(currentParagraph.trim());
            currentParagraph = word + ' ';
        } else {
            currentParagraph += word + ' ';
        }
    }
    
    if (currentParagraph.trim()) {
        paragraphs.push(currentParagraph.trim());
    }
    
    const content = [
        // Header
        {
            tag: 'h3',
            children: ['🛡️ BitChat: Comunicación Anónima sin Internet']
        },
        {
            tag: 'p',
            children: [
                {
                    tag: 'em',
                    children: ['Una solución revolucionaria para comunicarse en Cuba sin depender de internet, usando solo Bluetooth y de forma completamente anónima.']
                }
            ]
        },
        {
            tag: 'hr'
        },

        // Author section  
        {
            tag: 'h4',
            children: ['👤 Autor']
        },
        {
            tag: 'p',
            children: [
                'Por: ',
                {
                    tag: 'strong',
                    children: [authorName]
                },
                youtubeUrl ? [
                    ' | ',
                    {
                        tag: 'a',
                        attrs: { href: youtubeUrl },
                        children: ['🎥 Ver video original en YouTube']
                    }
                ] : ''
            ].flat().filter(Boolean)
        },
        {
            tag: 'hr'
        },
        
        // Download section
        {
            tag: 'h4',
            children: ['📱 Descargar BitChat']
        },
        {
            tag: 'p',
            children: [
                {
                    tag: 'strong',
                    children: ['iOS (iPhone): ']
                },
                {
                    tag: 'a',
                    attrs: { href: iosLink },
                    children: ['Descargar en App Store']
                }
            ]
        },
        {
            tag: 'p',
            children: [
                {
                    tag: 'strong',
                    children: ['Android (Samsung, LG, Xiaomi, Huawei): ']
                },
                {
                    tag: 'a',
                    attrs: { href: androidLink },
                    children: ['Descargar en Google Play']
                }
            ]
        },
        {
            tag: 'hr'
        },
        
        // Key features
        {
            tag: 'h4',
            children: ['✨ Características Principales']
        },
        {
            tag: 'ul',
            children: [
                {
                    tag: 'li',
                    children: ['🔒 100% anónimo y privado']
                },
                {
                    tag: 'li',
                    children: ['🌐 100% descentralizado (no requiere servidores)']
                },
                {
                    tag: 'li',
                    children: ['📡 Funciona solo con Bluetooth (sin internet)']
                },
                {
                    tag: 'li',
                    children: ['🔋 Funciona incluso durante apagones']
                },
                {
                    tag: 'li',
                    children: ['📶 Rango de 80-100 metros por dispositivo']
                },
                {
                    tag: 'li',
                    children: ['🕷️ Crea redes mesh automáticamente']
                }
            ]
        },
        {
            tag: 'hr'
        },
        
        // How it works
        {
            tag: 'h4',
            children: ['⚙️ ¿Cómo Funciona?']
        },
        {
            tag: 'blockquote',
            children: [
                {
                    tag: 'p',
                    children: ['Cuando abres BitChat con Bluetooth activado, tu teléfono se conecta automáticamente con otros dispositivos cercanos que tengan la app. Si hay más dispositivos conectados a esos, la red se extiende como una malla (mesh), permitiendo comunicación a largas distancias sin internet.']
                }
            ]
        }
    ];
    
    // Add content paragraphs
    content.push({
        tag: 'h4',
        children: ['📝 Mensaje del Autor']
    });
    
    paragraphs.forEach((paragraph, index) => {
        content.push({
            tag: 'p',
            children: [paragraph]
        });
        
        // Add spacing every few paragraphs
        if ((index + 1) % 3 === 0 && index < paragraphs.length - 1) {
            content.push({
                tag: 'p',
                children: ['...']
            });
        }
    });
    
    // Footer
    content.push(
        {
            tag: 'hr'
        },
        {
            tag: 'p',
            children: [
                {
                    tag: 'strong',
                    children: ['💡 ¿Por qué es importante?']
                }
            ]
        },
        {
            tag: 'p',
            children: ['En situaciones donde el internet es limitado o inexistente, la comunicación sigue siendo un derecho humano fundamental. BitChat ofrece una alternativa descentralizada que no puede ser fácilmente bloqueada o monitoreada.']
        },
        {
            tag: 'p',
            children: [
                {
                    tag: 'em',
                    children: [`Artículo creado el ${new Date().toLocaleDateString('es-ES')} | Información compartida con fines educativos`]
                }
            ]
        }
    );
    
    return content;
}

async function main() {
    console.log('🚀 Starting BitChat Telegraph Publisher...\n');
    
    const telegraph = new TelegraphClient();
    const inputFile = path.join(__dirname, 'output.txt');
    
    try {
        // Step 1: Parse content from file
        console.log('📄 Step 1: Reading and parsing content from output.txt...');
        const parsedData = parseContentFromFile(inputFile);
        console.log(`✅ Title extracted: "${parsedData.title}"`);
        console.log(`✅ Author: ${parsedData.authorName}`);
        console.log(`✅ YouTube Channel: ${parsedData.youtubeUrl}`);
        
        // Step 2: Create Telegraph account
        console.log('\n📋 Step 2: Creating Telegraph account...');
        await telegraph.createAccount(
            'BitChatCuba',
            parsedData.authorName || 'Bachecubano',
            parsedData.youtubeUrl || 'https://youtube.com/@bachecubano'
        );
        
        console.log('\n' + '─'.repeat(60) + '\n');
        
        // Step 3: Create Telegraph content
        console.log('📝 Step 3: Creating formatted Telegraph content...');
        const telegraphContent = createTelegraphContent(parsedData);
        
        // Step 4: Publish to Telegraph
        console.log('🚀 Step 4: Publishing to Telegraph...');
        const page = await telegraph.createPage(
            parsedData.title,
            telegraphContent,
            parsedData.authorName || 'Bachecubano',
            parsedData.youtubeUrl
        );
        
        console.log('\n' + '═'.repeat(60) + '\n');
        console.log('🎉 ¡BitChat article published successfully!');
        console.log(`\n🌐 Your article is now live at: ${page.url}`);
        console.log('\n📱 Share this link to help others learn about BitChat!');
        console.log('\n🇨🇺 ¡Viva la comunicación libre y descentralizada!');
        
    } catch (error) {
        console.error('\n💥 Something went wrong:', error.message);
        process.exit(1);
    }
}

// Run the publisher
if (require.main === module) {
    main();
}

module.exports = { TelegraphClient, parseContentFromFile, createTelegraphContent };
