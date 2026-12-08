import { pipeline, TextToAudioPipeline } from "@huggingface/transformers";

//load pipeline once
let synthinstance: Promise<TextToAudioPipeline> | null = null;
//let cachedembed: Float32Array | null = null;

export function preloadtts()
{
    if(!synthinstance)        
    {
        synthinstance = pipeline('text-to-speech', 'Xenova/mms-tts-eng', {dtype: 'q8'});
    }
    return synthinstance;
}

export default async function texttospeech(text: string)
{
    /*if(!synthinstance)
    {
        //synthinstance = await pipeline('text-to-speech', 'onnx-community/Kokoro-82M-v1.0-ONNX', {dtype: 'q8'});
        synthinstance = await pipeline('text-to-speech', 'Xenova/mms-tts-eng', {dtype: 'q8'});
    }*/

    /*if(!cachedembed)
    {
        const response = await fetch('https://huggingface.co/datasets/Xenova/transformers.js-docs/resolve/main/speaker_embeddings.bin');

        const buffer = await response.arrayBuffer();
        cachedembed = new Float32Array(buffer);
    }

    const result = await synthinstance(text, {speaker_embeddings: cachedembed});
    */
    //const audiodata = Array.isArray(result.audio) ? result.audio[0]: result.audio;

    //playaudio(audiodata, result.sampling_rate);

    const synth = await preloadtts();

    const result = await synth(text) //{ voice: 'af_heart' });
    const audiodata = Array.isArray(result.audio) ? result.audio[0]: result.audio;
    playaudio(audiodata, result.sampling_rate)
}

function playaudio(audiodata: Float32Array, samplerate: number)
{
    const audiocontext = new AudioContext();
    const buffer = audiocontext.createBuffer(1, audiodata.length, samplerate);
    buffer.copyToChannel(new Float32Array(audiodata), 0);

    const source = audiocontext.createBufferSource();
    source.buffer = buffer;
    source.connect(audiocontext.destination);
    source.start();
}