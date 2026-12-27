const fs = require('fs').promises;

async function fileOperations() {
    try {
        // Create a file and write data
        await fs.writeFile('sample.txt', 'Hello, Node.js!');
        console.log('File created successfully.');

        // Read the file
        let data = await fs.readFile('sample.txt', 'utf8');
        console.log('File Content:', data);

        // Append data to the file
        await fs.appendFile('sample.txt', '\nFile Handling using fs module.');
        console.log('Data appended successfully.');

        // Read updated content
        data = await fs.readFile('sample.txt', 'utf8');
        console.log('Updated Content:', data);

        // Delete the file
        await fs.unlink('sample.txt');
        console.log('File deleted successfully.');

    } catch (error) {
        console.log('Error:', error.message);
    }
}

fileOperations();