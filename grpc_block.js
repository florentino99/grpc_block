const Client = require("@triton-one/yellowstone-grpc").default;
const {
  CommitmentLevel,
} = require("@triton-one/yellowstone-grpc");
const fs = require("fs")


async function subcrible(){
  
    const client = new Client(
        "http://127.0.0.1:10000/", 
        "", 
        {
            "grpc.max_receive_message_length": 64 * 1024 * 1024, 
        },
    );
    const stream = await client.subscribe()

    stream.on("data", (data) => {
//      console.log(JSON.stringify(data))
        let now = Math.floor(Date.now() / 1000)
        let timestamp = data?.block?.blockTime?.timestamp
        let slot = data?.block?.slot
        if (timestamp){
            console.log("delay", slot,  now - parseInt(timestamp), data.block.transactions.length)
        }
    });

    const req = {
        accounts: {},
        slots: {},
        transactions: {
        },
        transactionsStatus: {},
        entry: {},
        blocks: {
            FullBlock: {
                accountInclude: [
"DEXYosS6oEGvk8uCDayvwEZz4qEyDJRf9nFgYCaqPMTm",
  "AMM55ShdkoGRB5jVYPjWziwk8m5MpwyDgsMWHaMSQWH6",
  "CURVGoZn8zycx6FXwwevgBTB2gVvdbGTEpvMJDbgs2t4",
  "D3BBjqUdCYuP18fNvvMbPAZ8DpcRi4io2EsYHQawJDag",
  "BSwp6bEBihVLdqJRKGgzjcGLHkcTuzmSo1TQkHepzH8p",
  "C1onEW2kPetmHmwe74YC1ESx3LnFEpVau6g2pg4fHycr",
  "6MLxLqiXaaSUpkgMnWDTuejNZEz3kE7k2woyHGVFw319",
  "CLMM9tUoggJu2wagPkkqs9eFG4BWhVBZWkP1qv3Sp7tR",
  "H8W3ctz92svYg6mkn1UtGfu2aQr2fnUFHM1RhScEtQDt",
  "CTMAxxk34HjKWxQ3QLZK1HpaLXmBveao3ESePXbiyfzh",
  "cysPXAjehMpVKUapzbMCCnpFxUFFryEWEaLgnb9NrR8",
  "GNExJhNUhc9LN2DauuQAUJnXoy6DJ6zey3t9kT9A2PF3",
  "DSwpgjMvXhtGn6BsbqmacdBZyfLj6jSWf3HJpdJtmg6N",
  "Dooar9JkhdZ7J3LHN3A7YCuoGRUggXhQaG4kijfLGU2j",
  "dp2waEWSBy5yKmq65ergoU3G6qRLmqa6K7We4rZSKph",
  "FLUXubRmkEi2q6K3Y9kBPg9248ggaZVsoSFhtJHSrm1X",
  "7WduLbRfYhTJktjLw5FDEyrqoEv61aTTCuGAetgLjzN5",
  "Gswppe6ERWKpUTXvRPfXdzHhiCyJvLadVvXGfdpBqcE1",
  "HyaB3W9q6XdA5xwpU4XnSZV94htfmbmqJXZcEbRaJutt",
  "PERPHjGBqRHArX4DySjwM6UJHiR3sWAatqfdBS2qQJu",
  "DCA265Vj8a9CEuX1eb1LWRnDT7uK6q1xMipnNyatn23M",
  "jupoNjAxXgZ4rjzxzPMP4oxduvQsQtZzyknqvzYNrNu",
  "CrX7kMhLC3cSsXJdT7JDgqrRVWGnUpX3gfEfxxU2NVLi",
  "EewxydAPCCVuNEyrVN68PuSYdQ7wKn27V9Gjeoi8dy3S",
  "2wT8Yq49kHgDzXuPxZSaeLaH1qbmGXtEyPy64bL7aD3c",
  "9tKE7Mbmj4mxDjWatikzGAtkoWosiiZX9y6J4Hfm2R8H",
  "MarBmsSgKXdrN1egZf5sqe1TMai9K1rChYNDJgjq7aD",
  "MERLuDFBMmsHnsBPZw2sDQZHvXFMwp8EdjudcU2HKky",
  "5B23C376Kwtd1vzb5LCJHiHLPnoWSnnx661hhGGDEv8y",
  "Eo7WjKq67rjJQSZxS6z3YkapzY3eMj6Xy8X5EQVn5UaB",
  "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo",
  "1MooN32fuBBgApc8ujknKJw5sef3BVwPGgz3pto1BAh",
  "srmqPvymJeFKQ4zGQed1GFppgkRHL9kaELCbyksJtPX",
  "DjVE6JNiYqPL2QXyCUUh8rNjHrbz9hXHNYt99MQ59qw1",
  "9W959DqEETiGZocYWCQPaJ6sBmUzgfxXfqGeTEdp3aQP",
  "PSwapMdSai8tjrEXcxFeQth87xC4rRsa4VA5mhGhXkP",
  "PhoeNiXZ8ByJGLkxNfZRnkUfjvmuYqLR89jjFHGqdXY",
  "6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P",
  "CAMMCzo5YL8w4VFF8KVHrK22GGUsp5VTaW7grrKgrWqK",
  "CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C",
  "675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8",
  "5quBtoiQqxF9Jv6KYKctB59NT3gtJD2Y65kdnB1Uev3h",
  "SSwpkEEcbUqx4vtoEByFjSkhKdCT862DNVb52nZg1UZ",
  "SP12tWFxD9oJsVWNavTTBZvMbA6gkAmxtVgxdqvyvhY",
  "SPMBzsVUuoHA4Jm6KunbsotaahvVikZs1JyTW6iJvbn",
  "SSwapUtytfBdBn1b9NUGG6foMVPtcWgpRU32HToDUZr",
  "SCHAtsf8mbjyjiv4LkhLKutTf6JnZAbdJKFkXQNMFHZ",
  "9xQeWvG816bUx9EPjHmaT23yvVM2ZWbrrpZb9PusVFin",
  "5ocnV1qiCgaQR8Jb8xWnVbApfaygJ8tNoZfgPwsgx9kx",
  "Hsn6R7N5avWAL4ScKHYgmwFyhnQ7ZEun94AmTiptPRdA",
  "swapNyd8XiQwJ6ianp9snpu4brUqFxadzvHebnAXjJZ",
  "swapFpHZwjELNnjvThjajtiVmkz3yPQEHjLtka2fwHW",
  "SPoo1Ku8WFXoNDMHPsrGSTSG1Y47rzgn41SLUNakuHy",
  "SSwpMgqNDsyV7mAgN9ady4bDVu5ySjmmXejXvy2vLt1",
  "SwaPpA9LAaLfeLi3a68M4DjnLqgtticKg6CnyNwgAC8",
  "SWiMDJYFUGj6cPrQ6QYYYWZtvXQdRChSVAygDZDsCHC",
  "SWimmSE5hgWsEruwPBLBVAFi3KyVfe8URU2pb4w7GZs",
  "2KehYt3KsEQR53jYcxjbQp2d2kCp4AkuQW68atufRwSr",
  "SwAPNuiTrUSw3p96z3dUBW7d51ge8UiRsnWAtRLnF8e",
  "whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc",
  "XuErbiqKKqpvN2X8qjkBNo2BwNvQp1WZKZTDgxKB95r"
],
                includeTransactions: [],
                includeAccounts: [],
                includeEntries: [],
            }
        },
        blocksMeta: {},
        accountsDataSlice: [],
        ping: undefined,
        commitment: CommitmentLevel.CONFIRMED, //for receiving confirmed txn updates
    }

    stream.write(req, (err) => {
        if (err === null || err === undefined) {
            console.log(err)
        } else {
            console.log(err)
        }
    });

}


subcrible()