from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/', methods=['GET'])
def home():
    return render_template('index.html')

@app.route('/greet', methods=['GET'])
def greet():
    # Ambil parameter nama dari URL
    name = request.args.get('name', 'Pengguna')
    return jsonify({"message": f"Halo, {name}! Selamat datang di aplikasi Flask yang dibuat dengan Python."})

@app.route('/wordcount', methods=['POST'])
def wordcount():
    try:
        # Ambil data JSON dari permintaan
        data = request.get_json()
        if not data or 'text' not in data:
            return jsonify({"error": "Permintaan harus berisi 'text'."}), 400

        # Hitung jumlah kata dalam teks
        text = data['text']
        word_count = len(text.split())

        return jsonify({"word_count": word_count})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    print("Memulai aplikasi Flask...\nBuka http://127.0.0.1:5000 untuk mengakses aplikasi.")
    app.run(debug=False)