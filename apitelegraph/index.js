const axios = require('axios');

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
                console.log(`🔑 Access Token: ${this.accessToken}`);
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

    async getPage(path, returnContent = true) {
        try {
            const response = await axios.get(`${this.baseURL}/getPage/${path}`, {
                params: {
                    return_content: returnContent
                }
            });

            if (response.data.ok) {
                return response.data.result;
            } else {
                throw new Error(response.data.error);
            }
        } catch (error) {
            console.error('❌ Error getting page:', error.message);
            throw error;
        }
    }
}

async function main() {
    console.log('🚀 Starting Telegraph Hello World App...\n');

    const telegraph = new TelegraphClient();

    try {
        // Step 1: Create a Telegraph account
        console.log('📋 Step 1: Creating Telegraph account...');
        await telegraph.createAccount(
            'HelloWorldApp',
            'Node.js Developer',
            'https://nodejs.org'
        );

        console.log('\n' + '─'.repeat(50) + '\n');

        // Step 2: Create content for our Hello World page
        console.log('📝 Step 2: Creating Hello World page...');
        
        const content = [
            {
                tag: 'h3',
                children: ['Hello, World! 🌍']
            },
            {
                tag: 'p',
                children: ['This is my first Telegraph article created with Node.js!']
            },
            {
                tag: 'p',
                children: [
                    'This simple app demonstrates how to use the ',
                    {
                        tag: 'strong',
                        children: ['Telegraph API']
                    },
                    ' to programmatically create and publish articles.'
                ]
            },
            {
                tag: 'blockquote',
                children: [
                    {
                        tag: 'p',
                        children: ['Telegraph is a minimalist publishing tool that allows you to create richly formatted posts and push them to the Web in just a click.']
                    }
                ]
            },
            {
                tag: 'p',
                children: [
                    'Visit ',
                    {
                        tag: 'a',
                        attrs: {
                            href: 'https://telegra.ph'
                        },
                        children: ['Telegra.ph']
                    },
                    ' to learn more!'
                ]
            },
            {
                tag: 'hr'
            },
            {
                tag: 'p',
                children: [
                    {
                        tag: 'em',
                        children: [`Created with ❤️ using Node.js on ${new Date().toLocaleDateString()}`]
                    }
                ]
            }
        ];

        // Step 3: Publish the page
        const page = await telegraph.createPage(
            'Hello World from Node.js',
            content,
            'Node.js Developer',
            'https://nodejs.org'
        );

        console.log('\n' + '─'.repeat(50) + '\n');
        console.log('🎉 Success! Your Hello World article has been published!');
        console.log(`\n🌐 You can view it at: ${page.url}`);
        console.log('\n📱 The page will also look great in Telegram Instant View!');

    } catch (error) {
        console.error('\n💥 Something went wrong:', error.message);
        process.exit(1);
    }
}

// Run the app
if (require.main === module) {
    main();
}

module.exports = { TelegraphClient };
