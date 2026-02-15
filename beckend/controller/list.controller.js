import { response } from "express";
import { List } from "../model/list.model.js";

export const create = async (request, response) => {
    try {
        let { title, description, status } = request.body;
        let image = request.file.filename;
        let list = await List.create({ title, description, status, image });
        return response.status(200).json({ messgae: "List Create", list })
    } catch (err) {
        console.log(err);
        return response.status(500).json({ error: "Internal server error" })
    }
}


export const fetch = async (request, response) => {
    try {
        let list = await List.find();
        return response.status(200).json({ messgae: "fetch success", list })

    } catch (err) {
        console.log(err);
        return response.status(500).json({ error: "Internal server error" });
    }
}

export const deleteby = async (request, response) => {
    try {
        let { id } = request.params;
        let list = await List.deleteOne({ _id: id })
        return response.status(200).json({ messgae: "delete success", list })
    } catch (err) {
        console.log(err)
        return response.status(500).json({ error: 'internal server error ' })
    }
}

export const updateBy = async (request, response) => {
    try {
        let { title, description, status } = request.body;
        let { id } = request.params

        let list = await List.updateOne({ _id: id }, { $set: { title, description, status } })
        return response.status(200).json({ message: "update success" })
    }
    catch (err) {
        console.log(err)
        return response.status(500).json({ error: "internal server errror " })
    }
}

export const fetchId = async (request, response) => {
    try {
        let { id } = request.params;
        let list = await List.findOne({ _id: id });
        return response.status(200).json({ message: "fetch success", list });
    } catch (err) {
        console.log(err)
        return response.status(500).json({ error: "Internal server error" })
    }
}